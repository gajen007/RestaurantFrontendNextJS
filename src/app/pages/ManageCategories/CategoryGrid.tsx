import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useRouter } from 'next/navigation';

interface CategoryGridProps{
  categoryID:string;
  categoryName:string;
  imageURL:string;
  description:string;
}

export default function CategoryGrid({categoryID,categoryName,imageURL,description}:CategoryGridProps) {
  const router = useRouter();

  const toSingleCategory = (cID:string)=>{
    router.push(`/pages/ManageCategories/SingleCategory?categoryID=${cID}`);
  };

    return (
      <div className="card rounded-xl" onClick={()=>toSingleCategory(categoryID)} >
        <div className='column'>
        <div className='row'>{categoryName}</div>
        <Image
loader={srcLoader}
            src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
        <div className='row'>{description}</div>
        </div>
      </div>
    );
  }