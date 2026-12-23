import React from 'react';

function Rightsection({imageURL, productName, productDescription, learnMore}) {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 mt-5 p-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                        <a href={learnMore}>LearnMore</a>
                    </div>
                </div>
                <div className='col-6 '>
                    <img src={imageURL} ></img>
                </div>
            </div>
        </div>
     );
}

export default Rightsection;