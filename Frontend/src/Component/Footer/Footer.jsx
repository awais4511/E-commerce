import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.webp'
import facebook from '../../assets/facebook.png'
import instagram from '../../assets/instagram.png'
import whatsapp from '../../assets/whatsapp.png'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={logo} alt="" height="40px"/>
            <p>Shopify</p>
        </div>
        <ul className='footer-link'>
            <li>About Us</li>
            <li>Company</li>
            <li>Offices</li>
            <li>Products</li>
            <li>Contact</li>
        </ul>
        <div className="footer-social-icon">
            <div className="footer-icon-container">
                <img src={facebook} alt="" height="25px"/>
            </div>
            <div className="footer-icon-container">
                <img src={instagram} alt="" height="25px" />
            </div>
            <div className="footer-icon-container">
                <img src={whatsapp} alt="" height="25px"/>
            </div>
        </div>
        <div className="footer-copyright">
            <hr />
            <p>Copyright @ 2023 All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer