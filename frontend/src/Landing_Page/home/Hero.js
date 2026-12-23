import React from 'react'

function Hero() {
    return ( 
        <div className='container p-5 mb-5'>
            <div className='row text-center'>
                <img src='media/homeHero.png' alt='Hero img' className='mb-3'></img>
                <h1 className='mt-3'>Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds  </p>
                <button className='btn btn-primary fs-5 p-2 mb-5'style={{width: "20%", margin: "auto" }} >Signup Now</button>
            </div>
        </div>
     );
}

export default Hero;