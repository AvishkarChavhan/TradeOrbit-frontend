import React from "react";
function Education() {
  return (
    <div className="container mb-5 ">
      <div className="row align-items-center">
        <div className=" col-12 col-md-6">
          <img
            src="media/images/education.svg"
            alt="education-img"
            style={{ width: "90%" }}
          />
        </div>
        <div className=" col-12 col-md-6 align-items-center pt-4">
          <h1 className="fs-2">Free and open market education</h1>
          <p className="mb-3 mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="#" className="d-block" style={{ textDecoration: "none" }}>
            Varsity <i class="fa-solid fa-arrow-right"></i>
          </a>
          <p className="mt-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="#" className="d-block" style={{ textDecoration: "none" }}>
            TradingQ&A <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
