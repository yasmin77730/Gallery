
import React, { useEffect, useState } from "react";
import Loading from '../../components/Loading/Loading';
import { useParams } from 'react-router-dom';
import axios from "axios";

export default function ProductDetails() {
     let [productDetails,setProductDetails] =useState(null);
    let {id}= useParams()
    

    async function getProductDetails() {
        const options={
            url:`https://fakestoreapi.com/products/${id}`,
            method:"GET"
        }
        let {data}=  await axios.request(options)
  console.log(data)
  setProductDetails(data)
    
    }
    useEffect(()=>{
        getProductDetails()
    },[])
  return (
   <>
  {productDetails?  <div className="container mx-auto px-4 py-10 max-w-7xl">
      <div className="flex flex-col md:flex-row gap-10 items-start bg-white shadow-lg rounded-lg p-6">
        {/* صورة المنتج */}
        <div className="w-full md:w-1/2">
          <img
            src={productDetails.image}
            alt=""
            className="w-full h-[400px] object-contain border p-4 rounded"
          />
        </div>

        {/* التفاصيل */}
        <div className="w-full md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{productDetails.title}</h1>
          <p className="text-gray-500 text-sm capitalize">{productDetails.category}</p>

          <div className="flex items-center gap-2">
            <span className="text-yellow-400">
              <i className="fa-solid fa-star"></i>
            </span>
            <span className="text-gray-700 font-medium">{productDetails.rating.rate}</span>
            <span className="text-gray-400">{productDetails.rating.count} reviews</span>
          </div>

          <p className="text-2xl font-bold text-amber-600">{productDetails.price} LE</p>
           <p className="text-gray-600 leading-relaxed">{productDetails.description}</p>

          

          <button className="mt-4 px-6 py-3 bg-amber-500 text-white font-medium rounded hover:bg-amber-600 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>: <Loading/>}
   </>
  )
}
