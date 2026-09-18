import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom"; // These are required for setup
import './index.css';
import TopNavbar from './landing_page/TopNavbar';

import HomePage from './landing_page/home/Homepage';
import Signup from './landing_page/signup/signup';
import AboutPage from './landing_page/about/AboutPage';
import ProductPaje from './landing_page/products/ProductPaje';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import Footer from './landing_page/Footer';
import NotFound from './landing_page/NotFound';


// 1.BrowserRouter is a component that enables routing in a React application. It uses the HTML5 history API to keep the 
// UI in sync with the URL. The Routes component is used to define the different routes in the application, and the Route 
// component is used to specify which component should be rendered for each route.

//2.Routes is a component that is used to define the different routes or links in the application. It acts as a container
//  for all the Route components. Each Route component specifies a path and the component that should be rendered when that path is matched.

//3.Route is a component that is used to define a specific route in the application. 
// It takes two main props: path and element.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <TopNavbar />
  <Routes>
    <Route path="/" element={<HomePage />}></Route> // This line defines a route for the root path ("/") of the application. When the user navigates to the root URL, the HomePage component will be rendered.
    <Route path="/signup" element={<Signup />}></Route>
    <Route path="/about" element={<AboutPage />}></Route>
    <Route path="/products" element={<ProductPaje />}></Route>
    <Route path="/pricing" element={<PricingPage />}></Route>
    <Route path="/support" element={<SupportPage />}></Route>
    <Route path="*" element={<NotFound />}></Route> // This line defines a catch-all route for any paths that do not match the defined routes. When the user navigates to an undefined URL, the NotFound component will be rendered, displaying a 404 error message.
  </Routes>
  <Footer />
  </BrowserRouter>
);

