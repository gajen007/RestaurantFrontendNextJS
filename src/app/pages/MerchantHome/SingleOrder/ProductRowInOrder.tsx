import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

export default function ProductRowInOrder(props:any) {

    return (<div className="card">
        <div className='row'>
            <Image
                src={`${ImageBaseURL}${props.imageURL}`}
                alt="Description of the image"
                width={50}
                height={50}
            />&nbsp;
            <label>{props.productName}</label>&nbsp;
            <label>$&nbsp;{props.unitPrice}</label>&nbsp;
            <label>X&nbsp;{props.quantity}</label>&nbsp;
        </div>
      </div>);
  }
//productID
