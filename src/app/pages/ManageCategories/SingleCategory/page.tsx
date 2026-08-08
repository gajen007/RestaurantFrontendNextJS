'use client'
import { ChangeEvent, Suspense, useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useRouter, useSearchParams } from 'next/navigation'; //Server Components do not use the useParams hook.
import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import ProductGrid from "@/app/pages/ManageProducts/ProductGrid";

const ToBeSuspended = ()=>{
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categoryID,setCategoryID]  = useState<string | null>();
  const [categoryName,setCategoryName] = useState<string>("");
  const [imageURL,setImageURL] = useState<string>("");
  const [description,setDescription] = useState<string>("");
  const [productsCount,setProductsCount] = useState<string>("");
  const [editMode,setEditMode] = useState(false);
  const [productsOfThisCategory,setProductsOfThisCategory] = useState<Product[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files && event.target.files[0]; // Get the selected file
  if (file) {
    setSelectedFile(file);
  } else {
    setSelectedFile(null);
  }
};

interface SingleCategoryRes {
  categoryName:string;
  imageURL:string;
  description:string;
  productsCount:string;
}
  const getSingleCategory = async (cID:string)=>{
      try {
          await axios.get<SingleCategoryRes>(ApiEndPoint + 'product/getSingleCategory?categoryID='+cID).then((res) => {
              const arrived = res.data;
              setCategoryName(arrived.categoryName);
              setImageURL(arrived.imageURL);
              setDescription(arrived.description);
              setProductsCount(arrived.productsCount);
          });
  
      } catch (e:unknown) {
        if (e instanceof Error) {
          // Access properties of Error (e.g., e.message)
          console.error(e.message);
        } else {
          // Handle cases where 'e' is not an Error object
          console.error('An unknown error occurred:', e);
        }
      }
    };

    interface Product {
      productID:string;
      productName:string;
      unitPrice:string;
      imageURL:string;
      categoryName:string;
      description:string;
      measuredBy:string;
    }

  const getProductsOfCategory = async (cID:string)=>{
      try {
          await axios.get<Product[]>(ApiEndPoint + 'product/getProductsOfCategory?categoryID='+cID).then((res) => {
              setProductsOfThisCategory(res.data)
          });
  
      } catch (e:unknown) {
        if (e instanceof Error) {
          // Access properties of Error (e.g., e.message)
          console.error(e.message);
        } else {
          // Handle cases where 'e' is not an Error object
          console.error('An unknown error occurred:', e);
        }
      }
  };

  const updateCategoryData = () =>{
      if (selectedFile&&categoryID) {
        const fd = new FormData();
        fd.append('categoryID',categoryID);
        fd.append('categoryName',categoryName);
        fd.append('description',description);
          fd.append('fileToUpload', selectedFile); // Append only if selectedFile is not null
          fetch(ApiEndPoint + 'product/editCategory', {
            method: 'POST',
            body: fd,
            mode: 'cors',
            cache: 'no-cache',
        })
        .then((response) => {
            if (response.status === 200) {
              return response.json();
            } else {
                alert('Backend Error..!');
                console.log(response.text());
            }
        })
        .then((data) => {
          alert(data.message);
            if (data.result){
                router.push('');
            }
        })
        .catch((e:unknown) => {
          if (e instanceof Error) {
              // Access properties of Error (e.g., e.message)
              console.error(e.message);
            } else {
              // Handle cases where 'e' is not an Error object
              console.error('An unknown error occurred:', e);
            }
            alert('CORS Error');
        });
      }
      else{
        alert("Please select File");
      }
  };

  useEffect(()=>{
    const someValue: string | null = searchParams.get('categoryID');
    if (someValue !== null) {
      setCategoryID(someValue);
    }
  },[searchParams]);

  useEffect(() => {
    const someValue: string | null = searchParams.get('categoryID');
    if (someValue !== null) {
      getSingleCategory(someValue);
    }
  }, [searchParams]);

  useEffect(() => {
    const someValue: string | null = searchParams.get('categoryID');
    if (someValue !== null) {
      getProductsOfCategory(someValue);
    }
  }, [searchParams]);

return <><div className="row mt-4"><label>{productsCount}&nbsp;Product(s)</label></div>
<div className="row mt-4">
    <label>Name:&nbsp;</label>
    <input disabled={!editMode} type="text" value={categoryName} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCategoryName(e.target.value)} />
</div>
<div className="row mt-4">
    <label>Description:&nbsp;</label>
    <input disabled={!editMode} type="text" value={description} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setDescription(e.target.value)} />
</div>
<div className="column mt-4 ml-4">
    <Image
loader={srcLoader}
        src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
        alt="Description of the image"
        width={250} // Required: Width of the image
        height={100} // Required: Height of the image
    />
    <div className="row mt-4">
        <label>Change Image (if preferred)</label>
        <input type="file" onChange={handleFileChange} id="fileToUpload"/>
    </div>
</div>
{
    editMode?
    <div className="column">
        <button onClick={()=>updateCategoryData()} className="mt-4 bg-green-500 hover:bg-green-700  text-white font-bold py-2 px-4 rounded w-full">Update Data</button>
        <button onClick={()=>setEditMode(false)} className="mt-4 bg-gray-500 hover:bg-gray-700 border-black border-2 text-black font-bold py-2 px-4 rounded w-full">Cancel Editing</button>
    </div>
    :<button onClick={()=>setEditMode(true)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded w-full">Edit Category</button>
}
<div className="row mt-4">
    {
        Array.isArray(productsOfThisCategory) && productsOfThisCategory.map((product:Product)=>{
      return <ProductGrid
        key={product.productID}
        productID={product.productID}
        productName={product.productName}
        categoryName={product.categoryName}
        imageURL={product.imageURL}
        description={product.description}
        unitPrice={product.unitPrice}
        measuredBy={product.measuredBy}
      />
        })
    }
</div></>
};

export default function Page() {

  return (<div className="column">
        <Suspense>
          <ToBeSuspended/>
        </Suspense>
    </div>
  
   
  );
}