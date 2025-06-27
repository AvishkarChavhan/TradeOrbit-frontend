import React from "react";
import "./universe.css";

function Universe() {
  return (
    <div className="container py-5">
      <div className="row">
        <h1 className="text-center mb-3  text-muted mt-5">
          The Zerodha Universe
        </h1>
        <p className="text-center mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row justify-content-center g-5 my-5">
        <div className="col-12 col-md-6 col-lg-4 text-center">
          <img
            src="media/images/zerodhaFundhouse.png"
            alt="mini-logo"
            className="img-fluid mb-3 logo-img"
          />
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-12 col-md-6 col-lg-4 text-center">
          <img
            src="media/images/sensibullLogo.svg"
            alt="mini-logo"
            className="img-fluid mb-3 logo-img"
          />
          <p>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-12 col-md-6 col-lg-4 text-center">
          <img
            src="media/images/tijori.svg"
            alt="mini-logo"
            className="img-fluid mb-3 logo-img"
          />
          <p>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>

        <div className="row my-5 justify-content-center g-4">
          <div className="col-12 col-md-6 col-lg-4 text-center">
            <img
              src="media/images/streakLogo.png"
              alt="mini-logo"
              className="img-fluid mb-3 logo-img"
            />
            <p>
              Systematic trading platform that allows you to create and backtest
              strategies without coding.
            </p>
          </div>
          <div className="col-12 col-md-6 col-lg-4 text-center">
            <img
              src="media/images/smallcaseLogo.png"
              alt="mini-logo"
              className="img-fluid mb-3 logo-img"
            />
            <p>
              Thematic investing platform that helps you invest in diversified
              baskets of stocks on ETFs.
            </p>
          </div>
          <div className="col-12 col-md-6 col-lg-4 text-center">
            <img
              src="media/images/dittoLogo.png"
              alt="mini-logo"
              className="img-fluid mb-3 logo-img"
            />
            <p>
              Personalized advice on life and health insurance. No spam and no
              mis-selling.
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center">
          <button className="btn btn-primary w-100 mt-3 mb-5">
            Sign up for free
          </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
