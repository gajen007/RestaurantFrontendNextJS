'use client'
import axios from 'axios';
import { useEffect, useState } from 'react';
import SearchResultGrid from './SearchResultGrid';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useDispatch } from 'react-redux'
import { addToCart } from '@/app/redux/cartSlice';

export default function SearchProduct() {
    const dispatch = useDispatch();
    const [typedText,setTypedText] = useState("");
    const [results,setResults] = useState([]);
    const [clickedProductID,setClickedProductID] = useState("");
    const [clickedProductName,setClickedProductName] = useState("");
    const [clickedProductPrice,setClickedProductPrice] = useState("");
    const [clickedProductImageURL,setClickedProducImageURL] = useState("");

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

    const searchProductByName = async (typed:string)=>{
        if (typed!=="") {
            setTypedText(typed)
            try {
                await axios.get(ApiEndPoint + 'combo/searchProductByName?searchedKey='+typed).then((res) => {
                    setResults(res.data);
                });
        
            } catch (e) {
                console.log(e)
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

    return (
    <div className="column">
            <div className="rowReverse">
            <input
            placeholder='Search Product'
            type="text" 
            value={typedText} onChange={(e)=>searchProductByName(e.target.value)}/>
            </div>
        <div className='gridContainer'>
    {
            Array.isArray(results) && results.map((product:any)=>{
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
    );
  }