import React from 'react';

function LeftSection({
    imageUrl,
    productName,
    productDespription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return (
        <div className="container">
    <div className="row align-items-center">
        <div className="col-6">
<img src={imageUrl} className="img-fluid" />                </div>
<div className="col-6">
                        <h1>{productName}</h1>
                    <p>{productDespription}</p>
                    <div>
                        <a href={tryDemo}>Try Demo<i class="fa fa-long-arrow-right"></i></a>
                        <a href={learnMore} style={{ marginLeft: '50px' }}>Learn More<i class="fa fa-long-arrow-right"></i></a>
                    </div>
                    <div className='mt-3'>
                        <a href={googlePlay}><img src="media/images/googlePlayBadge.svg"></img></a>
                        <a href={appStore}><img src="media/images/appstoreBadge.svg" style={{ marginLeft: '50px' }}></img></a>
                    </div>


                </div>
            </div>
        </div>
    );
}
export default LeftSection;