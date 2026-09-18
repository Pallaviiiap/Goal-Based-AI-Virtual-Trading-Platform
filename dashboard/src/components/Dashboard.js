import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./App";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import Goals from "./Goals";
import PortfolioIntelligence from "./PortfolioIntelligence";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = () => {
  return (
    <GeneralContextProvider>
      <div className="dashboard-container">
        <div className="content">
          <Routes>
            <Route exact path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/portfolio-intelligence" element={<PortfolioIntelligence />} />
          </Routes>
        </div>
      </div>
    </GeneralContextProvider>
  );
};

export default Dashboard;


// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Summary from "./Summary";

// const Dashboard = () => {
//   return (
//     <div>
//       <h1 style={{ color: "black" }}>DASHBOARD IS WORKING</h1>

//       <Routes>
//         <Route path="/" element={<Summary />} />
//       </Routes>
//     </div>
//   );
// };

// export default Dashboard;