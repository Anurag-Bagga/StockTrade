import React from 'react'

function Eductaion() {
    return ( 
        <div className='container p-5 mt-3'>
            <div className='row '>
                <div className='col-6'>
                    <img src='media/education.svg' style={{width:"70%"}}></img>
                </div>
                <div className='col-6 p-3'>
                    <h1 className='fs-2'>Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.</p>
                    <a href='' style={{textDecoration:"none"}}>Versity<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p>TradingQ&A, the most active trading and investment community in
            India for all your market related queries.</p>
                    <a href='' style={{textDecoration:"none"}}>TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Eductaion;