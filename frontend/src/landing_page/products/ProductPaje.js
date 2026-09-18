import React from 'react';

import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

import TopNavbar from '../TopNavbar';
import Footer from '../Footer';

function ProductPaje() {
    return (
        <>
            <Hero />
            <LeftSection imageUrl="media/images/kite.png"
                productName="Kite"
                productDespription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection
                imageUrl="media/images/console.png"
                productName="Console"
                productDespription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
                learnMore=""
            />
            <LeftSection imageUrl="media/images/coin.png"
                productName="Coin"
                productDespription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
            <RightSection
                imageUrl="media/images/Kiteconnect.png"
                productName="Kite Connect API"
                productDespription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
                learnMore=""
            />        
            <LeftSection imageUrl="media/images/varsity.png"
                productName="varsity mobile"
                productDespription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
                tryDemo=""
                learnMore=""
                googlePlay=""
                appStore="" />
                <p className="mt-5 mb-5 text-center">
                    Want to know more about our products? <a href="" style={{ textDecoration: "none" }}>Check out our product offering<i class="fa fa-long-arrow-right"></i></a>
                </p>
            <Universe />
        </>

    );
}

export default ProductPaje;
