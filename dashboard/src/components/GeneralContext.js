// import React, { useState } from "react";

// import BuyActionWindow from "./BuyActionWindow";

// // Creating a context for managing the state of the BuyActionWindow component
// const GeneralContext = React.createContext({
//   openBuyWindow: (uid) => {}, // uid is the unique identifier for the stock to be bought
//   closeBuyWindow: () => {},
// });

// // Creating a provider component for the GeneralContext to manage the state of the BuyActionWindow
// export const GeneralContextProvider = (props) => {
//   const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
//   const [selectedStockUID, setSelectedStockUID] = useState("");

//   // Function to handle opening the BuyActionWindow with the selected stock UID
//   const handleOpenBuyWindow = (uid) => {
//     setIsBuyWindowOpen(true);
//     setSelectedStockUID(uid);
//   };
// // Function to handle closing the BuyActionWindow and resetting the selected stock UID
//   const handleCloseBuyWindow = () => {
//     setIsBuyWindowOpen(false);
//     setSelectedStockUID("");

//     const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
// const [selectedStockUID, setSelectedStockUID] = useState("");

// const handleOpenSellWindow = (uid) => {
//   setIsSellWindowOpen(true);
//   setSelectedStockUID(uid);
// };

// const handleCloseSellWindow = () => {
//   setIsSellWindowOpen(false);
//   setSelectedStockUID("");
// };
//   };

//   return (
//     <GeneralContext.Provider
//       value={{
//         openBuyWindow: handleOpenBuyWindow,
//         closeBuyWindow: handleCloseBuyWindow,
//         openSellWindow: handleOpenSellWindow,
//         closeSellWindow: handleCloseSellWindow,
//       }}
//     >
//         {props.children}

//       {isBuyWindowOpen && (
//         <BuyActionWindow uid={selectedBuyStockUID} />
//       )}

//       {isSellWindowOpen && (
//         <SellActionWindow uid={selectedSellStockUID} />
//       )}
//     </GeneralContext.Provider>
//   );
// };

// export default GeneralContext;


import React, { useState } from "react";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid) => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  // BUY
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedBuyStockUID, setSelectedBuyStockUID] = useState("");

  // SELL
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedSellStockUID, setSelectedSellStockUID] = useState("");

  // Open Buy window
  const handleOpenBuyWindow = (uid) => {
    setIsBuyWindowOpen(true);
    setSelectedBuyStockUID(uid);
  };

  // Close Buy window
  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedBuyStockUID("");
  };

  // Open Sell window
  const handleOpenSellWindow = (uid) => {
    setIsSellWindowOpen(true);
    setSelectedSellStockUID(uid);
  };

  // Close Sell window
  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedSellStockUID("");
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
      }}
    >
      {props.children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedBuyStockUID} />
      )}

      {isSellWindowOpen && (
        <SellActionWindow uid={selectedSellStockUID} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;