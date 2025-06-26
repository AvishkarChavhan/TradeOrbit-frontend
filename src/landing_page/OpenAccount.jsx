import React from "react";
function OpenAccount() {
  return (
    <div className="container p-5 text-center mb-3">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10">
          <img
            src="media/images/homeHero.png"
            alt="hero image"
            className="img-fluid  mb-5"
          />
          <h1 className="mt-4">Open a Zerodha account</h1>
          <p className="fs-5 mt-3">
           Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
          </p>
          <button className="mt-4 mb-2 px-4 py-2 btn btn-primary fs-5">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
