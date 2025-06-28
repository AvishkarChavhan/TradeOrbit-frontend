import React from "react";

function Brokrage() {
  return (
    <div className="container py-4 my-5">
      <div className="row">
        <h1 className="mb-4 text-start text-muted">Equity</h1>
        <div className="col mb-5">
          <div className="table-responsive-sm">
            <table className="table table-bordered text-center table-striped align-middle">
              <thead className="table-secondary">
                <tr>
                  <th></th>
                  <th>Equity Delivery</th>
                  <th>Equity Intraday</th>
                  <th>F&O - Futures</th>
                  <th>F&O - Options</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Brokerage</td>
                  <td>Zero Brokerage</td>
                  <td>0.03% or Rs. 20/executed order whichever is lower</td>
                  <td>0.03% or Rs. 20/executed order whichever is lower</td>
                  <td>Flat Rs. 20 per executed order</td>
                </tr>
                <tr>
                  <td>STT/CTT</td>
                  <td>0.1% on buy & sell</td>
                  <td>0.025% on the sell side</td>
                  <td>0.02% on the sell side</td>
                  <td>
                    0.125% of the intrinsic value on options that are bought and
                    exercised <br /> 0.1% on sell side (on premium)
                  </td>
                </tr>
                <tr>
                  <td>Transaction Charges</td>
                  <td>NSE: 0.00297% BSE: 0.00375%</td>
                  <td>NSE: 0.00297% BSE: 0.00375%</td>
                  <td>NSE: 0.00173% BSE: 0</td>
                  <td>
                    NSE: 0.03503% (on premium) <br />
                    BSE: 0.0325% (on premium)
                  </td>
                </tr>
                <tr>
                  <td>GST</td>
                  <td>18% on (brokerage + SEBI + transaction charges)</td>
                  <td>18% on (brokerage + SEBI + transaction charges)</td>
                  <td>18% on (brokerage + SEBI + transaction charges)</td>
                  <td>18% on (brokerage + SEBI + transaction charges)</td>
                </tr>
                <tr>
                  <td>SEBI Charges</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                  <td>₹10 / crore</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row my-5">
        <h1 className="mb-3 text-start text-muted">Charges for Account Opening</h1>
        <div className="col-12 mt-5">
          <div className="table-responsive-sm">
            <table className="table table-bordered table-striped text-start align-middle">
              <thead className="table-secondary">
                <tr>
                  <th>Type of Account</th>
                  <th>Charges</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Online account</td>
                  <td>
                    <button className="btn bg-success text-white" style={{ cursor: "default" }}>
                      Free
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>Offline account</td>
                  <td>
                    <button className="btn bg-success text-white" style={{ cursor: "default" }}>
                      Free
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>NRI account (offline only)</td>
                  <td>₹500</td>
                </tr>
                <tr>
                  <td>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                  <td>₹500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Brokrage;
