import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

export default function ProductThumbnail(props:any) {
  const backgroundColor = props.clicked ? 'green' : 'white';
  const textColor = props.clicked ? 'white' : 'black';
    return (
      <div className="card" style={{ backgroundColor, color: textColor}}>
        <span>{props.productName}</span><br/>
        <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
      </div>
    );
  }