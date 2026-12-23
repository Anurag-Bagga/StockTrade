import React from 'react';

function Universe() {
    return ( 
        <div className='container mt-5'>
            <div className='row text-center'>
                <h1>The Zerodha Universe</h1>
                <p>
                    Extend your trading and investment experience even further with our
                    partner platforms
                </p>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/smallcaseLogo.png'></img>
                    <p className='text-small text-muted'>Thematic investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/streakLogo.png' style={{width:"35%"}}></img>
                    <p className='text-small text-muted'>Algo & strategy platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/sensibullLogo.svg' style={{width:"50%"}}></img>
                    <p className='text-small text-muted'>Options Trading platfrom</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/zerodhaFundhouse.png' style={{width:"50%"}}></img>
                    <p className='text-small text-muted'>Assest management</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/goldenpiLogo.png' style={{width:"50%"}}></img>
                    <p className='text-small text-muted'>Bonds Trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/dittoLogo.png' style={{width: "25%"}}></img>
                    <p className='text-small text-muted'>Insurance</p>
                </div>
                <button className='btn btn-primary mt-5' style={{width:"15%", margin:" auto"}}>
                    Sign up now
                </button>
            </div>
        </div>
     );
}

export default Universe;