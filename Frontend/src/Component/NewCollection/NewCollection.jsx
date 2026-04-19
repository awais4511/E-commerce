import React from 'react'
import './NewCollection.css'
import new_collection from '../../assets/new_collection'
import Item from '../../Component/Items/Item'

const NewCollection = () => {
  return (
    <div className='newcollection'>
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <div className='collection'>
            {new_collection.map((item,idx)=>{
                return <Item key={idx} name={item.name} id={item.id} new_price={item.new_price}
                old_price={item.old_price} image={item.image}/>
            })}
        </div>
    </div>
  )
}

export default NewCollection