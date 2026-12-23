import React from 'react';

function Leftsection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
        <div className='container mt-5'>
            <div className='row '>
                <div className='col-6 p-5'>
                    <img src={imageURL}></img>
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className='mt-3'>
                        <a href={tryDemo} >TryDemo<i class="fa fa-long-arrow-right p-1" aria-hidden="true"></i></a>
                        <a href={learnMore} style={{marginLeft:"70px"}}>Learn More<i class=" p-1 fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className='mt-3'>
                        <a href={googlePlay}><img src="media/googlePlayBadge.svg"></img></a>
                        <a href={appStore} style={{marginLeft:"30px"}}><img src="media/appStoreBadge.svg"></img></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Leftsection;