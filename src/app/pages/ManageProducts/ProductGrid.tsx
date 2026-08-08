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
  description:string;
  measuredBy:string;
}

export default function ProductGrid({productID, productName, categoryName, imageURL, unitPrice}:ProductGridProps) {
  const router = useRouter();
  const toSingleProduct = (pId:string)=>{
    router.push(`/pages/ManageProducts/SingleProduct?productID=${pId}`);
  };
    return (
      <div className="card rounded-xl bg-lime-950" onClick={()=>toSingleProduct(productID)}>
        <div className='column'>
          <div className='row text-yellow-400 font-bold'>{productName}&nbsp;({categoryName})</div>
          <div className='row'>
          <Image
            loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} 
            height={50}
            style={{borderRadius:"50%"}}
        />
          </div>
          <div className='row text-yellow-400 font-bold'>$:&nbsp;{unitPrice}</div>
      </div>
      </div>
    );
  }