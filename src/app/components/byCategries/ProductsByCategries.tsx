'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CategoryGridCustomer from './CategoryGridCustomer/CategoryGridCustomer';
import axios from 'axios';
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/redux/cartSlice';
import SearchResultGrid from "@/app/components/search/SearchResultGrid/SearchResultGrid";

export default function ProductsByCategries() {
  const [categories,setCategories] = useState([]);
  const [productsOfClickedCategory,setProductsOfClickedCategory] = useState([]);
  const [clickedCategoryID,setClickedCategoryID] = useState<string>("");
  const [clickedProductID,setClickedProductID] = useState<string>("");
  const [clickedProductName,setClickedProductName] = useState<string>("");
  const [clickedProductPrice,setClickedProductPrice] = useState<string>("");
  const [clickedProductImageURL,setClickedProducImageURL] = useState<string>("");
      const dispatch = useDispatch();
  
      const getProductIdWhenClicked = (productID:string,productName:string,productPrice:string,imageURL:string)=>{
        setClickedProductID(productID);
        setClickedProductName(productName);
        setClickedProductPrice(productPrice);
        setClickedProducImageURL(imageURL);
      };
  
      const getDataFromClickedProduct = (count:number)=>{
        dispatch(addToCart({
          itemID:parseInt(clickedProductID),
          itemName:clickedProductName,
          itemValue:parseFloat(clickedProductPrice),
          itemImage:clickedProductImageURL,
          itemCount:count}));
      };
  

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

  const getCategoryName = (categoryID:string)=>{
    const filtered = categories.filter(category => category['categoryID']===categoryID);
    return filtered[0]['categoryName'];
  }

  const getProductsOfCategoryIdWhenCategoryClicked = async (categoryID:string)=>{
    setClickedCategoryID(categoryID);
    try {
      await axios.get(ApiEndPoint + 'product/getProductsOfCategory?categoryID='+categoryID).then((res) => {
        setProductsOfClickedCategory(res.data);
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

  const cancelProductsSelection = ()=>{
    setClickedCategoryID("");
    setProductsOfClickedCategory([]);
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

interface Product {
  productID:string;
  productName:string;
  unitPrice:string;
  imageURL:string;
  categoryName:string;
  description:string;
}

  return (
    <div className="column">
    <div className='row'>
      {
        Array.isArray(categories) && categories.map((category:Category)=>{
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
      <div className="column" style={{margin:'1%',borderWidth:'1px',borderColor:'black',borderRadius:5}}>
          <div className="rowReverse">
            <button
            style={{margin:'1%'}}
            onClick={()=>cancelProductsSelection()}
            className="mt-4 bg-black text-yellow-600 hover:bg-yellow-600 hover:text-black font-bold py-1 px-2 rounded"
            type="button"
          >Exit {getCategoryName(clickedCategoryID)}</button>
          </div>
        <div className="row">
        {
            Array.isArray(productsOfClickedCategory) && productsOfClickedCategory.map((product:Product)=>{
              return <SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.productID,product.productName,product.unitPrice,product.imageURL)}
                passingCount={getDataFromClickedProduct}
                key={product.productID}
                productID={product.productID}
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