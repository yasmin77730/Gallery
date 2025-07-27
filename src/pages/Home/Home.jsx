import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
import { Link } from "react-router-dom";
import landImg from "../../../public/images/young-female-sitting-shopping-cart.png"
import Loading from "../../components/Loading/Loading";
import axios from "axios";

import LandingSlider from "../../components/Slider/LandingSlider";

export default function Home() {
  let [products,setProducts] =useState(null);
 let[searchProduct,setSearchProduct]= useState([]);
 let [sortOption, setSortOption] = useState('');

 function getSortedProducts(products) {
  if (!sortOption) return products;

  let sorted = [...products];

  if (sortOption === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'name-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sorted;
}

  function searchProductFn(value){
    if(value==""){
      setSearchProduct(products)
    }else{
      let myproducts=[...products]
      let filterProduct=myproducts.filter((pro)=>{
        return pro.title.toLowerCase().includes(value)

      })
      setSearchProduct(filterProduct)
    }

  }

  async function getProducts() {
    const options={
      url:"https://fakestoreapi.com/products",
      method:"GET"
    }
  let {data}=  await axios.request(options)
  console.log(data)
  setProducts(data);
  setSearchProduct(data)
    
  }
  useEffect(()=>{
    getProducts()

  },[])

  return (
    <>
      <div className="min-h-screen bg-white relative ">
        {/* Hero Section */}
    
         <LandingSlider/>

        {/* Cards Section */}
       <section className="mt-16" >
        {/*search bar */}
        <div>
          
<form className="max-w-md mx-auto">   
  <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
  <div className="relative">
    <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
      <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
      </svg>
    </div>
    <input onInput={(e)=>{
      searchProductFn(e.target.value)
    }} type="search" id="default-search" className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Search Product" required />
    
  </div>
</form>

        </div>
           {/*product sorting*/}
       <div className="flex justify-center items-center gap-4 my-6">
  <select
    onChange={(e) => setSortOption(e.target.value)}
    className="border px-4 py-2 rounded text-gray-800"
  >
    <option value="">Sort By</option>
    <option value="price-asc">Price: Low to High</option>
    <option value="price-desc">Price: High to Low</option>
    <option value="name-asc">Name: A - Z</option>
  </select>
</div>

          {/*product gallery*/}
         <h2 className='text-2xl  text-center font-semibold py-5'> Product Gallery</h2>
        {!products?<Loading/>:<div className=" grid sm:gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6  container mx-auto my-10 ">
          {getSortedProducts(searchProduct).map((product)=>{
            return <Card productInfo={product} key={product.id} />
          })}
           
          
        
         
        </div>
        }
        </section>
      </div>
    </>
  );
}
