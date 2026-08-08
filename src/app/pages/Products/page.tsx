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
    /*
    query GetProducts {
      products {
        nodes {
          id
          name
          #Categories
          ... on Product {
            productCategories{
              nodes {
          		name
        			}
            }
      		}
          ... on VariableProduct { price }
          ... on SimpleProduct { price }
        }
      }
    }
    */
    try {
        await axios.get(ApiEndPoint + 'product/getAllProducts').then((res) => {
          setProducts(res.data);
        });

    } catch (e:unknown) {
      if (e instanceof Error) {
        // Access properties of Error (e.g., e.message)
        console.error(e.message);
      } else {
        // Handle cases where 'e' is not an Error object
        console.error('An unknown error occurred:', e);
      }
    }
  };

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllProducts();
    },[]);


    interface Product {
      productID:string;
      databaseId:number;
      productName:string;
      unitPrice:string;
      imageURL:string;
      categoryName:string;
      description:string;
      measuredBy:string;
    }

  return (
    <div className='column'>
      <div className='rowReverse'>
      <Link href="ManageProducts/AddNewProduct">
        <button className="mt-4 bg-black text-yellow-600 hover:bg-yellow-600 hover:text-black font-bold py-2 px-4 rounded">Add New Product</button>
      </Link>
      </div>
      <div className='row'>
      {
            Array.isArray(products) && products.map((product:Product)=>{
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
      </div>
    </div>
  );
}