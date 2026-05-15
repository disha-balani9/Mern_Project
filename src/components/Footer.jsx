import React from 'react';
import './Footer.css';


function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerLeft">
          <h2 className="footerLogo">
            quirky
            <br />
            -fruity
          </h2>

          <div className="footerLinks">
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/">About</a></li>
              <li><a href="/">Menu</a></li>
            </ul>

            <ul>
              <li><a href="/">Smoothies</a></li>
              <li><a href="/">Juices</a></li>
              <li><a href="/">Fruits</a></li>
            </ul>

            <ul>
              <li><a href="/">Imports</a></li>
              <li><a href="/">Branches</a></li>
              <li><a href="/">Social Media</a></li>
            </ul>

            <ul>
              <li><a href="/">History</a></li>
              <li><a href="/">Job Vacancies</a></li>
            </ul>
          </div>
        </div>

        <div className="footerRight">
          <img src="11.png" alt="fruit" className="footerFruit" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;