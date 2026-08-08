import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useState } from 'react';
import './style.css'

interface ClickedProductGridProps {
  productID: string;
  productName: string;
  description: string;
  imageURL: string;
  unitPrice: string;
  
}

export default function ClickedProductGrid({productName, description, imageURL, unitPrice }:ClickedProductGridProps) {
    const [appear,setAppear] = useState(false);
    const productClicked = ()=>{
      setAppear(true);
    };

    return (
      <>
      <div 
      style={{ position: 'relative', display: 'inline-block' }}
      className="ClickedProductGrid" onClick={()=>productClicked()}>
        <div
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                  color: 'white',
                  fontSize: '15px',
                  textAlign: 'center',
                  borderRadius: '5px',
                  padding: '1px',
                  opacity: 1,
                }}
        >{productName}</div>
        <Image
            className='productImage'
            loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`}
            alt="Description of the image"
            width={100} 
            height={100} 
        />
        <span
        style={{
          position: 'absolute',
          top: '60%',
          left: '25%',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          fontSize: '15px',
          textAlign: 'center',
          padding: '1px',
          borderRadius: '5px',
          opacity: 1,
        }}
      >$&nbsp;{unitPrice}</span>
      </div>
              { appear && <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                  <div className="bg-cyan-950 border border-yellow-500 rounded-lg p-6">
                      <div className='row'>
                        <div style={{flexGrow:'11'}} className="productNameHeader bg-black text-yellow-600 font-bold pl-2">{productName}</div>
                        <button style={{flexGrow:'1'}} onClick={()=>setAppear(false)} className="modalCloseButton border border-black bg-yellow text-yellow-600 hover:bg-red-700 hover:text-white font-bold py-0 px-1">X</button>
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