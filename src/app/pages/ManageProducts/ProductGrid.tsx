import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useRouter } from 'next/navigation';

interface ProductGridProps {
  productID:string;
  productName:string;
  categoryName:string;
  imageURL:string;
  unitPrice:string;
  measuredBy:string;
  description:string;
}

export default function ProductGrid({productID, productName, categoryName, imageURL, unitPrice, measuredBy}:ProductGridProps) {
  const router = useRouter();
  const toSingleProduct = (pId:string)=>{
    router.push(`/pages/ManageProducts/SingleProduct?productID=${pId}`);
  };
    return (
      <div className="card rounded-xl" onClick={()=>toSingleProduct(productID)}>
        <div className='column'>
          <div className='row'>{productName}</div>
          <div className='row'>Category:&nbsp;{categoryName}</div>
          <div className='row'>
          <Image
loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"

            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        />
          </div>
          <div className='row'>Price:&nbsp;{unitPrice}</div>
          <div className='row'>Measured&nbsp;by:&nbsp;{measuredBy}</div>
      </div>
      </div>
    );
  }