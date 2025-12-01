import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct } from '../reducers/product';
import { Link } from 'react-router-dom';

const Products = () => {

  const data = useSelector((state)=>state.ProductSlice2.product)

  console.log(data);
  
  const dispatch = useDispatch()  

  useEffect(()=>{
    dispatch(getProduct())
  },[dispatch])
  
  return (
    <div> 
      {data?.products?.map((elem)=>{
        return (
          <div key={elem.id}>
            <h1>{elem.productName}</h1>
            <div className={`w-10 h-10 rounded-full`} style={{backgroundColor: elem.color}}></div>
            <h1>{elem.price}</h1>
            <Link to={`/infopage/${elem.id}`}>
          <img src={`http://37.27.29.18:8002/images/${elem.image}`} className='w-30 ' alt="" />
            </Link>
            <h1>{elem.hasDiscount}</h1>
            <h1>{elem.discountPrice}</h1>
            <h1>{elem.quantity}</h1>
            <h1>{elem.productInMyCart}</h1>
            <h1>{elem.categoryId}</h1>
            <h1>{elem.categoryName}</h1>
            <h1>{elem.productInfoFromCart}</h1>
          </div>
        )
      })} 
      <br />    
    </div>
  )
}

export default Products
