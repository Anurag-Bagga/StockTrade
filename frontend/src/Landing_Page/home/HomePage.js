import React from 'react';
import Awards from './Awards';
import Education from './Education';
import Hero from './Hero';
import Stat from './Stat';
import Pricing from './Pricing';
import OpenAccount from '../OpenAccount';
import Navbar from "../Navbar";
import Footer from "../Footer";

function HomePage() {
    return ( 
        <>
            <Hero/>
            <Awards/>
            <Stat/>
            <Pricing/>
            <Education/>
            <OpenAccount/>
        </>
     );
}

export default HomePage;