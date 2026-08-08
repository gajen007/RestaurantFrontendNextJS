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
    <div className="categoryGridCustomer" onClick={() => categoryClicked()}>
      <div className="column">
        <div className="row">{categoryName}</div>
        <Image
loader={srcLoader}
          src={`${ImageBaseURL}${imageURL}`}
          alt={description}
          width={100}
          height={100}
        />
      </div>
    </div>
  );
}