import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useState,useEffect } from 'react';

export default function ProductGrid(props:any) {
    const [appear,setAppear] = useState(false);
    const [chosenCount,setChosenCount] = useState(0);
    const productClicked = ()=>{
      props.passingID();
      setAppear(true);
    };

    const choose = ()=>{
      props.passingCount(chosenCount);
      setAppear(false);
    }

    return (
      <>
      <div className="searchResultGrid" onClick={()=>productClicked()}>
        <span>{props.productName} &nbsp;({props.categoryName})</span><br/>
        <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
        <span>Price:&nbsp;{props.unitPrice}</span><br/>
      </div>
              { appear && <div
                className="fixed inset-0 bg-black/50 flex justify-center items-center">
                  <div className="bg-white rounded-lg p-6">
                    <h2 className="text-lg font-bold">{props.productName}</h2>
                            <Image
                                src={`${ImageBaseURL}${props.imageURL}`}
                                alt={props.description}
                                width={500}
                                height={250}
                            />
                    
                    <label htmlFor={`q_${props.productID}`}>Quantity</label>&nbsp;
                    <input type="number" min="1" max="10"  value={chosenCount} 
                    onChange={(e)=>setChosenCount(e.target.value)}></input>
                    &nbsp;
                    <button 
                    onClick={()=>choose()} 
                    className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                      Choose
                    </button>&nbsp;&nbsp;
                    <button 
                    onClick={()=>setAppear(false)} 
                    className="mt-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                      Cancel
                    </button>&nbsp;
                  </div>
                </div>
      }
      </>
    );
  }