import React from 'react';
function Awards() {
    return (
        <div className='container mt-4 '>
            <div className='row align-items-center mb-3'>
                <div className='col-12 col-md-6 mb-3 mb-md-0 p-4'>
                    <img
                        src="media/images/largestBroker.svg"
                        alt="awards image"
                        className="img-fluid"
                    />
                </div>
                <div className='col-12 col-md-6 align-items-start p-4 mt-3'>
                    <h1>Largest StockBroker in India</h1>
                    <p className='mb-5'>2+ million zerodha clients contribute over 15% of retail order volumes in india daily by trading and investing in :  </p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>Futures and options</li>
                                <li>Commodity derivatives</li>
                                <li>currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>Stocks & IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds and Govt. Securities</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
            <div className='row my-2 p-3'><img className='center' src="media/images/pressLogos.png"/></div>
        </div>

    );
}

export default Awards;