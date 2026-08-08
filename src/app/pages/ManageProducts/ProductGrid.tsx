import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useRouter } from 'next/navigation';

export default function ProductGrid(props:any) {
  const router = useRouter();
  const toSingleProduct = (pId:string)=>{
    router.push(`/pages/ManageProducts/SingleProduct?productID=${pId}`);
  };
    return (
      <div className="card" onClick={()=>toSingleProduct(props.productID)}>
        <div className='column'>
          <div className='row'>{props.productName}</div>
          <div className='row'>Category:&nbsp;{props.categoryName}</div>
          <div className='row'>
          <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        />
          </div>
          <div className='row'>Price:&nbsp;{props.unitPrice}</div>
          <div className='row'>
            <p>{props.description}</p>
          </div>
          <div className='row'>Measured&nbsp;by:&nbsp;{props.measuredBy}</div>
      </div>
      </div>
    );
  }