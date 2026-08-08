import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useState } from 'react';
import './style.css'

interface SearchResultGridProps {
  productID: string;
  productName: string;
  description: string;
  categoryName: string;
  imageURL: string;
  unitPrice: string;
  
}

export default function SearchResultGrid({productName, description, categoryName, imageURL, unitPrice }:SearchResultGridProps) {
    const [appear,setAppear] = useState(false);
    const productClicked = ()=>{
      setAppear(true);
    };

    return (
      <>
      <div className="searchResultGrid" onClick={()=>productClicked()}>
        {productName} &nbsp;({categoryName})
        <Image
            className='productImage'
            loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={100} 
            height={100} 
        /><br/>
        <span>Price:&nbsp;{unitPrice}</span><br/>
      </div>
              { appear && <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                  <div className="bg-white rounded-lg p-6">
                      <div className='row'>
                        <div style={{flexGrow:'11'}} className="productNameHeader bg-black text-yellow-600 font-bold pl-2">{productName}</div>
                        <button style={{flexGrow:'1'}} onClick={()=>setAppear(false)} className="modalCloseButton bg-red-500 hover:bg-red-700 text-white font-bold py-0 px-1">X</button>
                      </div>
                      <Image
                        loader={srcLoader}
                        src={`${ImageBaseURL}${imageURL}`}
                        alt={description}
                        width={250}
                        height={250}
                        className='productImage mt-2 border-black border'
                      />
                      <div className='row mt-4'>
                        <span className="qLabel p-1">Unit Price:&nbsp;{unitPrice}</span>
                      </div>
                  </div>
                </div>
      }
      </>
    );
  }