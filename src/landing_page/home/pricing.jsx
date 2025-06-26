import React from "react";
function Pricing() {
  return (
    <div className="container mt-5 mb-4">
      <div className="row ">
        <div className="col-12 col-md-4 mr-5 mb-5">
          <h1 className="mb-3 fs-1">Unbeatable pricing</h1>
          <p className="text-muted ">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="#" style={{ textDecoration: "none" }}>
            see pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="col-12 col-md-6 mx-5">
          <div className="row g-3 ">
            <div className="col-12 col-sm-6 d-flex align-items-start">
              <img
                src="media/images/pricing01-eq.svg"
                alt="pricing-img"
                className="me-2"
                style={{ width: "50%" }}
              />
              <p style={{ fontSize: "13px" }} className="py-2 mt-2 ">Free account opening</p>
            </div>

            <div className="col-12 col-sm-5 d-flex align-items-start">
              <img
                src="media/images/pricing02-eq.svg"
                alt="pricing-img"
                className="me-2"
                style={{ width: "50%" }}
              />
              <p style={{ fontSize: "13px" }} className="py-2 mt-2 mb-0  ">
                Free equity delivery and direct mutual funds
              </p>
            </div>

            <div className="col-12 col-sm-6 d-flex align-items-start">
              <img
                src="media/images/other-trades.svg"
                alt="pricing-img"
                className="me-2"
                style={{ width: "50%" }}
              />
              <p style={{ fontSize: "13px" }} className="py-2 mt-2 ">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
