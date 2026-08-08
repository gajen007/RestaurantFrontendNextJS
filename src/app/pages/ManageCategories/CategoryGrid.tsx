import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { useRouter } from 'next/navigation';

export default function CategoryGrid(props:any) {
  const router = useRouter();

  const toSingleCategory = (cID:string)=>{
    router.push(`/pages/ManageCategories/SingleCategory?categoryID=${cID}`);
  };

    return (
      <div className="card" onClick={()=>toSingleCategory(props.categoryID)} >
        <div className='column'>
        <div className='row'>{props.categoryName}</div>
        <Image
            src={`${ImageBaseURL}${props.imageURL}`} // Path to your image (relative to public/ or an external URL)
            alt="Description of the image"
            width={50} // Required: Width of the image
            height={50} // Required: Height of the image
        /><br/>
        <div className='row'>{props.description}</div>
        </div>
      </div>
    );
  }