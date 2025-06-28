import React from 'react';
function Hero() {
    return ( 
        
        <div className="container">
            <h1 className='text-center fs-large mt-5 mb-3'>Charges</h1>
            <p className='text-center text-muted fs-5 mb-5'>List of all charges and taxes</p>
            <div className="row d-flex flex-wrap justify-content-center mt-4">

                <div className="col-12 col-md-4 p-3 my-5 ">
                    <img src="media/images/pricing01-eq.svg" alt="pricing-img"/>
                    <h2 className='text-muted text-center ' >Free equity delivery</h2>
                    <p className=' text-center mt-3 p-2'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>

                <div className="col-12 col-md-4 p-3 my-5">
                    <img src="media/images/other-trades.svg" alt="pricing-img"/>
                    <h2 className='text-muted text-center'>Intraday and F&O trades</h2>
                    <p className=' text-center mt-3 p-2'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>

                <div className="col-12 col-md-4 p-3 my-5 ">
                    <img src="media/images/pricing01-eq.svg" alt="pricing-img"/>
                    <h2 className='text-muted text-center'>Free direct MF</h2>
                    <p className=' text-center mt-3 p-2'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>

            </div>
        </div>
     );
}

export default Hero;