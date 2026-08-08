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
      <div className="searchResultGrid bg-cyan-950" onClick={()=>productClicked()}>
        <div className='row font-bold text-yellow-500'>{productName} &nbsp;({categoryName})</div>
        <Image
            className='productImage'
            loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={100} 
            height={100} 
        />
        <div className='row text-yellow-500 font-bold'>$:&nbsp;{unitPrice}</div>
      </div>
              { appear && <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                  <div className="bg-cyan-950 border border-yellow-500 rounded-lg p-6">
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
                        <span className="qLabel p-1 text-yellow-600 font-bold">Unit Price:&nbsp;$&nbsp;{unitPrice};&nbsp;<p className='text-yellow-600 font-bold'>{description}</p></span>
                      </div>
                  </div>
                </div>
      }
      </>
    );
  }