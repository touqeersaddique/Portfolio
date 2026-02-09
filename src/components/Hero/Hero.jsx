import React from "react";
import "./Hero.css";
import profile_img from "../../assets/asa.jpeg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={profile_img} alt="" />
      <h1>
        <span>I&apos;m Touqeer Siddique,</span> MERN Stack Devlepor based in
        Pakistan
      </h1>
      <p>
        i am MERN Stack Developer from Lahore,Pakistan with 3 years of
        experience in multiple companies
      </p>
      <div className="hero-action">
        <div className="hero-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect with me
          </AnchorLink>
        </div>
        {/* <div className="hero-resume">My resume</div> */}
        <a
  href="/Touqeer_Siddique_Resume.pdf"
  download="Touqeer_Siddique_Resume.pdf"
  className="hero-resume"
>
  My Resume
</a>

      </div>
    </div>
  );
};

export default Hero;
