'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CategoryGridCustomer from './CategoryGridCustomer';
import axios from 'axios';
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/redux/cartSlice';
import SearchResultGrid from "@/app/components/search/SearchResultGrid";

export default function ProductsByCategries() {
  const [categories,setCategories] = useState([]);
  const [productsOfClickedCategory,setProductsOfClickedCategory] = useState([]);
  const [clickedCategoryID,setClickedCategoryID] = useState("");
  const [clickedProductID,setClickedProductID] = useState("");
  const [clickedProductName,setClickedProductName] = useState("");
  const [clickedProductPrice,setClickedProductPrice] = useState("");
  const [clickedProductImageURL,setClickedProducImageURL] = useState("");
      const dispatch = useDispatch();
  
      const getProductIdWhenClicked = (productID:string,productName:string,productPrice:string,imageURL:string)=>{
        setClickedProductID(productID);
        setClickedProductName(productName);
        setClickedProductPrice(productPrice);
        setClickedProducImageURL(imageURL);
      };
  
      const getDataFromClickedProduct = (count:string)=>{
        dispatch(addToCart({
          itemID:clickedProductID,
          itemName:clickedProductName,
          itemValue:clickedProductPrice,
          itemImage:clickedProductImageURL,
          itemCount:count}));
      };
  

  const getAllCategories = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'product/getAllCategories').then((res) => {
          setCategories(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

  const getProductsOfCategoryIdWhenCategoryClicked = async (categoryID:string)=>{
    setClickedCategoryID(categoryID);
    try {
      await axios.get(ApiEndPoint + 'product/getProductsOfCategory?categoryID='+categoryID).then((res) => {
        setProductsOfClickedCategory(res.data);
      });

  } catch (e) {
      console.log(e)
  }
  };

  const cancelProductsSelection = ()=>{
    setClickedCategoryID("");
    setProductsOfClickedCategory([]);
  };

useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
    },[]);

  return (
    <div className="column">
    <div className='row'>
      {
        Array.isArray(categories) && categories.map((category:any)=>{
          return <CategoryGridCustomer
            key={category.categoryID}
            passingCategoryID={()=>getProductsOfCategoryIdWhenCategoryClicked(category.categoryID)}
            categoryID={category.categoryID}
            categoryName={category.categoryName}
            imageURL={category.imageURL}
            description={category.description}
          />
        })
      }
    </div>
    {
      clickedCategoryID!==""?
      <div className="column">
        <button
          onClick={()=>cancelProductsSelection()}
          className="mt-4 bg-black text-white font-bold py-2 px-4 rounded"
          type="button"
        >
          Close
        </button>
        <div className="row">
        {
            Array.isArray(productsOfClickedCategory) && productsOfClickedCategory.map((product:any)=>{
              return <SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.productID,product.productName,product.unitPrice,product.imageURL)}
                passingCount={getDataFromClickedProduct}
                key={product.productID}
                productName={product.productName}
                categoryName={product.categoryName}
                imageURL={product.imageURL}
                unitPrice={product.unitPrice}
                description={product.description}
              />
            })
        }
        </div>

      </div>
      :null
    }
    </div>
  );
}