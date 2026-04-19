import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Bredcrum from '../Component/BredCrums/BredCrum';
import ProductDisplay from '../Component/ProductDisplay/ProductDisplay';
import Description from '../Component/Description/Description';
import RelatedProduct from '../Component/RelatedProduct/RelatedProduct';


const Product = () => {
  const {all_product} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e)=> e.id === parseInt(productId));
  return (
    <div>
      <Bredcrum product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProduct/>
    </div>
  )
}

export default Product