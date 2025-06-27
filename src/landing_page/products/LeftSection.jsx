import React from "react";

function LeftSection({ imageUrl, productName, productDes, link1, link2 }) {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-8 text-center mb-4 mb-md-0">
          <img
            src={imageUrl}
            alt="product-img"
            className="img-fluid"
            style={{ maxWidth: "60%" }}
          />
        </div>

        <div className="col-12 col-md-4">
          <h1 className="pt-4 text-muted mb-4 fs-1 text-center text-md-start">
            {productName}
          </h1>
          <p className="text-center text-md-start">{productDes}</p>

          <div className="d-flex flex-column flex-md-row gap-4 justify-content-center justify-content-md-start mt-4">
            <a href="#" className="text-decoration-none fs-5">
              {link1}
            </a>

            <a href="#" className="text-decoration-none fs-5">
              {link2}
            </a>
          </div>

          <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-4 flex-wrap">
            <img
              src="media/images/googlePlayBadge.svg"
              alt="google-play"
              style={{ height: "40px" }}
            />
            <img
              src="media/images/appstoreBadge.svg"
              alt="app-store"
              style={{ height: "40px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
