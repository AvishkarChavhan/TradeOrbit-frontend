function Team() {
  return (
    <div className="container py-5 my-3">
      <h1 className="text-center my-5 ">People</h1>
      <div className="row">
        <div className="col-12 col-md-6 my-5 text-center ">
          <img src="media/images/nithinKamath.jpg " alt="nitin-img"  style={{width:"60%",borderRadius:"50%"}}/>
          <h3 className="mt-4 pt-3">Nithin Kamath</h3>
          <p>Founder, CEO</p>
        </div>
        <div className="col-12 col-md-6 my-5 pt-4">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>Connect on <a href="#" style={{textDecoration:"none"}}>Homepage</a> /<a style={{textDecoration:"none"}}href=""> TradingQnA</a> /<a href='#' style={{textDecoration:"none"}}>Twitter</a> </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
