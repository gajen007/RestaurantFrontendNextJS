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

    } catch (e) {
        console.log(e)
    }
  };

useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
    },[]);

  return (
    <>
      <div className="card">
        <Link className='link' href="ManageCategories/AddNewCategory" >Add New Category</Link>
      </div>
      {
        Array.isArray(categories) && categories.map((category:any)=>{
          return <CategoryGrid
            key={category.categoryID}
            categoryID={category.categoryID}
            categoryName={category.categoryName}
            imageURL={category.imageURL}
            description={category.description}
          />
        })
      }
    </>
  );
}