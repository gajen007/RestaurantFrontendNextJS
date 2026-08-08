'use client'
import Link from 'next/link';
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CategoryGrid from './CategoryGrid';
import axios from 'axios';

export default function Page() {
  const [categories,setCategories] = useState([]);

  const getAllCategories = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'product/getAllCategories').then((res) => {
          setCategories(res.data);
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
    getAllCategories();
    },[]);

    interface Category {
      categoryID:string;
      categoryName:string;
      imageURL:string;
      description:string;
    }

  return (
    <div className='column'>
      <div className='rowReverse'>
      <Link href="ManageCategories/AddNewCategory" >
        <button className="mt-4 bg-black text-yellow-600 hover:bg-yellow-600 hover:text-black font-bold py-2 px-4 rounded">Add New Category</button>
      </Link>
      </div>
      <div className='row'>
      {
        Array.isArray(categories) && categories.map((category:Category)=>{
          return <CategoryGrid
            key={category.categoryID}
            categoryID={category.categoryID}
            categoryName={category.categoryName}
            imageURL={category.imageURL}
            description={category.description}
          />
        })
      }
      </div>
    </div>
  );
}