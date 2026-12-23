import React from 'react';

function Team() {
    return (
      <div className="container border-top ">
        <div className="row mt-5  ">
          <h1 className="text-center">People</h1>
        </div>
        <div className="row p-5  text-muted fs-7">
          <div className="col-6 p-5 text-center">
            <img
              src="media/Anurag.jpg"
              style={{ width: "50%", borderRadius: "100%" }}
            ></img>
            <h3 className="mt-5">Anurag</h3>
            <h5>Founder, CEO</h5>
          </div>
          <div className="col-6 p-5 mt-5">
            <p>
              Anurag bootstrapped and founded Zerodha in 2026 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
             <p >
            Connect on <a href="" style={{textDecoration: "none"}}>Homepage</a> / <a href="" style={{textDecoration: "none"}}>TradingQnA</a> /{" "}
            <a href="" style={{textDecoration: "none"}}>Twitter</a>
          </p>
          </div>
        </div>
      </div>
    );
}

export default Team;