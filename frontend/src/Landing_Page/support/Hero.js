import React from 'react';

function Hero() {
    return ( 
         <section className='container-fluid  supportHero'>
            <div className=' supportWrapper p-5'>
                <h4>Support portal</h4>
                <a href=''>Track Tickets</a>
            </div>
            <div className='row p-3 m-3'>
                <div className='col-6 p-5'>
                    <h1 className='fs-4'>Search for an answer or browse help topics to create a ticket</h1>
                    <input placeholder='How do I activate F&Q'></input><br></br>
                    <a href=''>Track account Opeaning</a>
                    <a href=''>Track segment activation</a>
                    <a href=''>Intraday margins</a>
                    <a href=''>Kite user manual</a>
                </div>
                <div className='col-6 p-5'>
                    <h1 className='fs-4'>Feature</h1>
                    <ol>
                        <li><a href=''>Current takeovers and Delisting - January 2026</a></li>
                        <li><a href=''>Track Segment activation</a></li>
                    </ol>
                </div>
            </div>
        </section>
     );
}

export default Hero;