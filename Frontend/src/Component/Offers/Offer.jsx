import React from 'react'
import './Offer.css'
import exclu from '../../assets/exclu.webp'

const Offer = () => {
    return (
        <div className='offer'>
            <div className="offer-left">
                <h1>Exclusive</h1>
                <h1>Offers For You</h1>
                <p>ONLY ON BEST SELLER PRODUCTS</p>
                <button>Check Now</button>
            </div>
            <div className="offer-right">
                <img src={exclu} alt="" height="330px" />
            </div>
        </div>
    )
}

export default Offer