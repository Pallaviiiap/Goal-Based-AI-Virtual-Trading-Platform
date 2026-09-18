import React, {useState, useContext} from "react";
import { ArrowDownRight, ArrowUpRight, BarChart3, MoreHorizontal, Search } from "lucide-react";
import { watchlist } from "../data/data";
import GeneralContext from "./GeneralContext";
import DoughnutChart from "./DoughnoutChart";

const WatchList = () => {
  const [query, setQuery] = useState("");
  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name.toLowerCase().includes(query.toLowerCase())
  );
  const data = {
    labels: watchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <aside className="watchlist-container">
      <div className="watchlist-heading">
        <div>
          <p className="eyebrow">MARKET MONITOR</p>
          <h2>Watchlist</h2>
        </div>
        <span className="counts">{watchlist.length} / 50</span>
      </div>
      <label className="search-container">
        <Search size={15} aria-hidden="true" />
        <input
          name="search"
          id="search"
          placeholder="Search symbols"
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <ul className="list">
        {filteredWatchlist.map((stock) => {
          return <WatchListItem stock={stock} key={stock.name} />;
        })}
      </ul>

      <div className="chart-card">
        <div className="chart-card-heading">
          <div><p className="eyebrow">ALLOCATION VIEW</p><h3>Watchlist prices</h3></div>
          <BarChart3 size={17} aria-hidden="true" />
        </div>
        <DoughnutChart data={data} />
      </div>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = () => {
    setShowWatchlistActions(true);
  } 

  const handleMouseLeave = () => {
    setShowWatchlistActions(false);
  } 

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <div className="watch-symbol">
          <span className={stock.isDown ? "symbol-dot down" : "symbol-dot up"} />
          <p>{stock.name}</p>
        </div>
        <div className="itemInfo">
          <span className={stock.isDown ? "percent down" : "percent up"}>{stock.percent}</span>
          {stock.isDown ? <ArrowDownRight className="down" size={15} /> : <ArrowUpRight className="up" size={15} />}
          <span className="price">₹{stock.price.toFixed(2)}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>

  );  
}

const WatchListActions = ({uid}) => {
    const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return (
    <span className="actions">
      <button className="buy" onClick={() => openBuyWindow(uid)}>Buy</button>
      <button className="sell" onClick={() => openSellWindow(uid)}>Sell</button>
      <button className="action" aria-label={`Analytics for ${uid}`} title="Analytics">
        <BarChart3 size={15} />
      </button>
      <button className="action" aria-label={`More options for ${uid}`} title="More options">
        <MoreHorizontal size={15} />
      </button>
    </span>
  );
};