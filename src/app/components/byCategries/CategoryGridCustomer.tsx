import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

export default function CategoryGridCustomer(props:any) {
    const categoryClicked = ()=>{
    props.passingCategoryID();
  };

    return (
        <div
        className='column' 
        style={{borderColor:'blue',borderWidth:'1px'}}
        onClick={()=>categoryClicked()}
        >
        <div className='row'>{props.categoryName}</div>
        <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
        <div className='row'>{props.description}</div>
        </div>
    );
  }