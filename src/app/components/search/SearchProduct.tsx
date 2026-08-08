'use client'
import axios from 'axios';
import { useEffect, useState } from 'react';
import SearchResultGrid from './SearchResultGrid/SearchResultGrid';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/redux/cartSlice';

export default function SearchProduct() {
    const dispatch = useDispatch();
    const [typedText,setTypedText] = useState<string>("");
    const [results,setResults] = useState([]);
    const [clickedProductID,setClickedProductID] = useState<string>("");
    const [clickedProductName,setClickedProductName] = useState<string>("");
    const [clickedProductPrice,setClickedProductPrice] = useState<string>("");
    const [clickedProductImageURL,setClickedProducImageURL] = useState<string>("");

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

    const searchProductByName = async (typed:string)=>{
        if (typed!=="") {
            setTypedText(typed)
            try {
                await axios.get(ApiEndPoint + 'product/searchProductByName?searchedKey='+typed).then((res) => {
                    setResults(res.data);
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
        }
        else{
            setTypedText("");
            setResults([]);
        }
    };

    useEffect(()=>{
        //Authenticate(); //runs twice; WHY ?
        },[]);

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
            <div className="rowReverse">
            <input className='searchInput'
            placeholder='Search Product Here...'
            type="text" 
            value={typedText} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>searchProductByName(e.target.value)}/>
            </div>
        <div className='gridContainer'>
    {
            Array.isArray(results) && results.map((product:Product)=>{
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
    );
  }