import React from 'react';
import Hero from './Hero.js';
import Brockrage from './Brokrage';
import OpenAccount from "../OpenAccount.js";

function PricingPage() {
    return ( 
        <>
            <Hero/>
            <OpenAccount/>
            <Brockrage/>
        </>
     );
}

export default PricingPage;