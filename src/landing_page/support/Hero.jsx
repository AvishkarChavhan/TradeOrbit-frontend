import React from "react";
import "./hero.css";
function Hero() {
  return (
    <div className="container-fluid support">
      <div className="row px-5 ">
        <div className="col-md-12 d-flex justify-content-between">
          <h1 className="mx-5 my-5 fs-3">Support Portal</h1>
          <h3 className="mx-5 my-5 fs-5">Track tickets</h3>
        </div>
      </div>
      <div className="row px-2 mx-3 pb-5 d-flex justify-content-between">
        <div className="col-12 px-4 col-md-8">
          <h1 className="mb-5">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <div className="input-group mb-4">
          <input
            type="text"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected ..."
          ></input>
          <span className="input-group-text">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>
            </div>

          <p className="my-5 d-flex justify-content-evenly ">
            <a href="">Track account opening</a>
            <a href=""> Track segment activation</a>
            <a href="">Intraday margins</a>
            <a href="">Kite user manual</a>
          </p>
        </div>
        <div className=" col-12 col-md-4 pb-5">
          <h3>Featured</h3>
          <p>
            <a href="">
              1.Exclusion of F&O contracts on 8 securities from August 29, 2025
            </a>
          </p>
          <p>
            <a href="">
              2.Revision in expiry day of Index and Stock derivatives contracts
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
