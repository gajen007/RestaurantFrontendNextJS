'use client'
import Link from 'next/link';
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
//import { Authenticate } from '@/app/globals/Authenticate';
//import { useRouter } from 'next/navigation';
import axios from 'axios';
import ProductGrid from './ProductGrid';

export default function Page() {
  //const router = useRouter();
  const [products,setProducts] = useState([]);
  
  const getAllProducts = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'product/getAllProducts').then((res) => {
          setProducts(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllProducts();
    },[]);

  return (
    <>
    <div className="card">
      <Link className='link'
      href="ManageProducts/AddNewProduct"
    >Add New Product</Link>

    </div>
    {
            Array.isArray(products) && products.map((product:any)=>{
              return <ProductGrid
                key={product.productID}
                productID={product.productID}
                productName={product.productName}
                categoryName={product.categoryName}
                imageURL={product.imageURL}
                description={product.description}
                unitPrice={product.unitPrice}
                measuredBy={product.measuredBy}
              />
            })
          }
    </>

  );
}