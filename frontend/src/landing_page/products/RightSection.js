import React from 'react';

function RightSection({
    imageUrl,
    productName,
    productDespription,
    learnMore,
}) {
    return (
        <div className="container mt-5">
    <div className="row align-items-center">
        <div className="col-6">
                    <h1>{productName}</h1>
                    <p>{productDespription}</p>
                    <div>
                        <a href={learnMore} style={{ marginLeft: '50px' }}>Learn More<i class="fa fa-long-arrow-right"></i></a>
                    </div>
                </div>
                <div className="col-6">
    <img src={imageUrl} className="img-fluid" />
</div>
            </div>
        </div>
    );
}
export default RightSection;