import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import './style.css';

interface CategoryGridCustomerProps {
  categoryID:string;
  categoryName: string;
  imageURL: string;
  description:string;
  passingCategoryID: () => void;
}

export default function CategoryGridCustomer({
  categoryName,
  imageURL,
  description,
  passingCategoryID,
}: CategoryGridCustomerProps) {
  const categoryClicked = () => {
    passingCategoryID();
  };

  return (
      <div 
        className='categoryGridCustomerOuter'
        onClick={() => categoryClicked()}
        >
        <Image
          loader={srcLoader}
          src={`${ImageBaseURL}${imageURL}`}
          alt={description}
          width={200}
          height={200}
          className="categoryGridCustomer"
        />
        <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          fontSize: '17px',
          padding: '10px',
          borderRadius: '5px',
          opacity: 1,
        }}
      >
        {categoryName}
      </div>
        </div>
  );
}