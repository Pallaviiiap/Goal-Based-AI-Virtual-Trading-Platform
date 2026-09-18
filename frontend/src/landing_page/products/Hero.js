import React from 'react';

function Hero() {
    return (
        <div className='border-bottom'>
        <div className='container'>
            <div className='row p-3 text-center mt-5'>
                <h1>Technology</h1>
                <h3 className="text-muted fs-4 mt-3">Sleek, modern and intuitive trading platform</h3>
                <p className="mt-3 mb-5">
                    Check out our<a href="" style={{ textDecoration: "none" }}> investment offering<i class="fa fa-long-arrow-right"></i></a></p>
            </div>
        </div>
        </div>
    );
}

export default Hero;