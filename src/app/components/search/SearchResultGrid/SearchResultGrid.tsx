import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import './style.css'

interface SearchResultGridProps {
  passingID: ()=> void;
  passingCount: (count: number)=> void;
  productID: string;
  databaseId:number;
  productName: string;
  description: string;
  categoryName: string;
  imageURL: string;
  price: string;
  
}

export default function SearchResultGrid({productID, productName, description, categoryName, imageURL, price, passingID, passingCount}:SearchResultGridProps) {
    const [appear,setAppear] = useState(false);
    const [chosenCount,setChosenCount] = useState(0);
    const productClicked = ()=>{
      passingID();
      setAppear(true);
    };

    const choose = () => {
      passingCount(chosenCount);
      setAppear(false);
    };

    return (
      <>
      <div className="searchResultGrid" onClick={()=>productClicked()}>
        {productName} &nbsp;({categoryName})
        <Image
            loader={srcLoader}
            src={imageURL} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
        <span>Price:&nbsp;{price}</span><br/>
      </div>
              { appear && <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                  <div className="bg-white rounded-lg p-6">
                      <div className='row'>
                        <div style={{flexGrow:'11'}} className="productNameHeader bg-black text-yellow-600 font-bold pl-2">{productName}</div>
                        <button style={{flexGrow:'1'}} onClick={()=>setAppear(false)} className="modalCloseButton bg-red-500 hover:bg-red-700 text-white font-bold py-0 px-1">X</button>
                      </div>
                      <Image
                        loader={srcLoader}
                        src={imageURL}
                        alt={description}
                        width={250}
                        height={250}
                        className='productImage mt-2 border-black border'
                      />
                      <div className='row mt-4'>
                        <label className="qLabel p-1" htmlFor={`q_${productID}`}>Quantity</label>
                        <input className="qInput p-1" type="number" min="1" max="10"  value={chosenCount} 
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const val = parseInt(e.target.value);
                          setChosenCount(isNaN(val) ? 0 : val); // Fallback to 0 if NaN
                          }}
                        ></input>
                      </div>
                      <div className='row'>
                        <button onClick={()=>choose()} className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded w-full">
                          Add to&nbsp;<FontAwesomeIcon icon={faCartShopping} />
                        </button>
                      </div>
                  </div>
                </div>
      }
      </>
    );
  }