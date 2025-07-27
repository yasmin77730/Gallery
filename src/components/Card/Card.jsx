import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({productInfo}) {
  const {id,title,price,category,image,
    rating: { rate },}= productInfo
  return (
    <div className="group relative shadow-lg rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 ">
      {/* Image + Overlay */}
      <div className="relative">
        <img
          src={image}
          className="w-full h-64 object-contain bg-white"
          alt="Product"
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-slate-700 bg-opacity-60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        
          <Link to={"/cart"} className="w-10 h-10 flex items-center justify-center bg-amber-400 text-white rounded-full shadow-md cursor-pointer hover:bg-amber-500">
            <i className="fa-solid fa-cart-shopping"></i>
          </Link>

          
          <Link to={`/product/${id}`} className="w-10 h-10 flex items-center justify-center bg-amber-400 text-white rounded-full shadow-md cursor-pointer hover:bg-amber-500">
            <i className="fa-solid fa-eye"></i>
          </Link>
        </div>
      </div>
      {/* Card Body */}
      <div className="bg-white p-4 space-y-2">
       <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{title}</h3>
        <p className="text-sm text-gray-600">{category}</p>
        <div className="flex justify-between items-center pt-2">
          <span className="font-bold text-gray-800">{price} LE</span>
          <div className="flex items-center text-yellow-400">
            <i className="fa-solid fa-star mr-1"></i>
            <span className="text-gray-700">{rate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
