import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import './style.css';
import { useState } from 'react';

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

  const [isHovered, setIsHovered] = useState(false);


  return (
      <div 
        style={{ position: 'relative', display: 'inline-block' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        >
        <Image
          loader={srcLoader}
          src={`${ImageBaseURL}${imageURL}`}
          alt={description}
          width={200}
          height={200}
          className="categoryGridCustomer"
          onClick={() => categoryClicked()}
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
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out',
        }}
      >
        {categoryName}
      </div>
        </div>
  );
}