import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

interface ProductRowInOrderProps{
    productID:number;
    imageURL:string;
    productName:string;
    unitPrice:string;
    quantity:string;
}

export default function ProductRowInOrder({imageURL, productName, unitPrice, quantity}:ProductRowInOrderProps) {

    return (<div className="card rounded-xl">
        <div className='row mt-1'>
            <Image
loader={srcLoader}
                src={`${ImageBaseURL}${imageURL}`}
                alt="Description of the image"

                width={50}
                height={50}
                className='border border-black'
            />&nbsp;
            <div className='column ml-2 mt-2'>{productName}</div>
            <div className='column ml-2 mt-2'>$&nbsp;{unitPrice}</div>
            <div className='column ml-2 mt-2'>X&nbsp;{quantity}</div>
        </div>
      </div>);
  }
//productID
