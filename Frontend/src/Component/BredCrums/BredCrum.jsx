import React from 'react'
import "./BredCrum.css";
import arrow_icon from "../../assets/arrow_icon.png"
const Bredcrum = (props) => {
const {product} = props;
  return (
    <div className='bredcrums'>
Home <img src={arrow_icon} alt="" height="10px"/> 
SHOP <img src={arrow_icon} alt="" height="10px" />
{product.category} <img src={arrow_icon} alt="" height="10px" /> 
{product.name} 
    </div>
  )
}

export default Bredcrum