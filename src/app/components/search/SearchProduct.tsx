'use client'
import axios from 'axios';
import { useEffect, useState } from 'react';
import SearchResultGrid from './SearchResultGrid/SearchResultGrid';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useDispatch } from 'react-redux'

export default function SearchProduct() {
    const [typedText,setTypedText] = useState<string>("");
    const [results,setResults] = useState([]);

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
         //runs twice; WHY ?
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