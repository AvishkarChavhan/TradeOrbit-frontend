import React from "react";
import "./raiseticket.css";
function RaiseTicket() {
  return (
    <div className="container  my-4 ">
      <div className="row d-flex flex-wrap justify-content-center">
        <h1 className="text-muted fs-2 text-start my-5">
          To create a ticket, select a relevant topic
        </h1>
        <div className="col-12 col-md-4 px-1">
          <h3 className="fs-4 text-start mb-2 "><i class="fa-solid fa-circle-plus"></i>  Account Opening</h3>
          <a href="">Resident individual</a><br/>
          <a href="">Minor</a><br/>
          <a href="">Non Resident Indian (NRI)</a><br/>
          <a href="">Glossary</a><br/>
        </div>
        <div className="col-12 col-md-4 px-1">
          <h3><i class="fa-solid fa-user"></i> Your Zerodha Account</h3>
          <a href=""> Your Profile</a><br/>
          <a href="">Account modification</a><br/>
          <a href="">
            Client Master Report (CMR) and Depository Participant (DP)
          </a><br/>
          <a href="">Nomination</a><br/>
        </div>
        <div className="col-12 col-md-4 px-1" >
          <h3><i class="fa-solid fa-chart-simple"></i> Kite</h3>
          <a href="">IPO</a><br/>
          <a href="">Trading FAQs</a><br/>
          <a href="">Margin Trading Facility (MTF) and Margins</a><br/>
          <a href="">Charts and orders</a><br/>
        </div>
      </div>
      <div className="row   my-5 d-flex flex-wrap justify-content-center">
        <div className="col-12 col-md-4 px-1">
          <h3><i class="fa-regular fa-square-caret-up"></i> Fund</h3>
          <a href="">Add money</a><br/>
          <a href="">Withdraw money</a><br/>
          <a href="">Add bank accounts</a><br/>
          <a href="">eMandates</a><br/>
        </div>
        <div className="col-12 col-md-4 px-1">
          <h3><i class="fa-solid fa-terminal"></i> Console</h3>
          <a href=""> Portfolio</a><br/>
          <a href="">Corporate actions</a><br/>
          <a href="">Funds statement</a><br/>
          <a href="">Reports</a><br/>
        </div>
        <div className="col-12 col-md-4 px-1">
          <h3><i class="fa-solid fa-coins"></i> Coin</h3>
          <a href="">Mutual funds</a><br/>
          <a href="">National Pension Scheme (NPS)</a><br/>
          <a href="">Features on Coin</a><br/>
          <a href="">Payments and Orders</a><br/>
        </div>
      </div>
    </div>
  );
}

export default RaiseTicket;
