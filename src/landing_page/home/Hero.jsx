import React from "react";
import "./hero.css";

function Hero() {
  return (
    <div className="container p-5 text-center mb-3">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10">
          <img
            src="media/images/homeHero.png"
            alt="hero image"
            className="img-fluid  mb-5"
          />
          <h1 className="mt-4">Invest in everything</h1>
          <p className="fs-5 mt-3">
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
          <button className="mt-4 mb-2 px-4 py-2 btn btn-primary fs-5">
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
