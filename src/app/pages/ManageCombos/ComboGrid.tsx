import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

export default function ComboGrid(props:any) {

    return (
      <div className="card">
        <span>{props.comboName}</span><br/>
        <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={500} // Required: Width of the image
            height={300} // Required: Height of the image
        /><br/>
        <span>$.{props.comboPrice}</span><br/>
        <span>{props.description}</span><br/>
      </div>
    );
  }
