import React from "react";
import {render, screen} from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../Landing_Page/home/Hero";

describe("Hero component", ()=>{
    test("renders hero image", ()=>{
        render(<Hero/>);
        const HeroImage = screen.getByAltText("Hero img");
        expect(HeroImage).toBeInTheDocument();
        expect(HeroImage).toHaveAttribute("src",'media/homeHero.png')
    })
})
