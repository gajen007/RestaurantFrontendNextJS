'use client'
import { ChangeEvent, useEffect, useState, Suspense } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { srcLoader } from '@/app/globals/ImageLoader';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

const ToBeSuspended = ()=>{
  const router = useRouter();
  const searchParams = useSearchParams();
  const [productID,setProductID]  = useState<string>("");
  const [productName,setProductName] = useState<string>("");
  const [categoryID,setCategoryID] = useState<string>("");
  const [categories,setCategories] = useState([]);
  const [measuredBy,setMeasuredBy] = useState<string>("");
  const [unitPrice,setUnitPrice] = useState<string>("");
  const [imageURL,setImageURL] = useState<string>("");
  const [description,setDescription] = useState<string>("");
  const [editMode,setEditMode] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0]; // Get the selected file
    if (file) {
      setSelectedFile(file);
    } else {
      setSelectedFile(null);
    }
  };

  interface Product {
    productID:string;
    productName:string;
    unitPrice:string;
    imageURL:string;
    categoryName:string;
    description:string;
    categoryID:string;
    measuredBy:string;
  }

  const getSingleProductOnly = async ()=>{
      try {
          await axios.get<Product>(ApiEndPoint + 'product/getSingleProductOnly?productID='+productID).then((res) => {
              const arrived = res.data;
              setProductName(arrived.productName);
              setCategoryID(arrived.categoryID);
              setMeasuredBy(arrived.measuredBy);
              setUnitPrice(arrived.unitPrice);
              setImageURL(arrived.imageURL);
              setDescription(arrived.description);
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

    const getAllCategories = async ()=>{
      try {
          await axios.get(ApiEndPoint + 'product/getAllCategories').then((res) => {
            setCategories(res.data);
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

  const updateProductData = () =>{
      if (!selectedFile) {
          alert("Please select a file first.");
          return;
        }
        const fd = new FormData();
        fd.append('categoryID',categoryID);
        fd.append('productName',productName);
        fd.append('description',description);
        fd.append('unitPrice',unitPrice);
        fd.append('measuredBy',measuredBy);
        
        if (selectedFile&&productID) {
          fd.append('productID',productID);
          fd.append('fileToUpload', selectedFile); // Append only if selectedFile is not null
          fetch(ApiEndPoint + 'product/editProduct', {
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
        } else {
          alert('No file selected.');
        }

        
  };

  useEffect(() => {
    const someValue: string | null = searchParams.get('productID');
    if (someValue !== null) {
        setProductID(someValue);
    }
}, [searchParams]); // Add searchParams as a dependency

useEffect(() => {
  if (productID) {
      getSingleProductOnly();
  }
  getAllCategories();
}, [productID]); //add productID as a dependency.

  interface Category {
      categoryID:string;
      categoryName:string;
      imageURL:string;
      description:string;
  }

  return (
    <div className="column">
        <div className="row mt-4">
            <label>Name:&nbsp;</label>
            <input disabled={!editMode} type="text" value={productName} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setProductName(e.target.value)} />
        </div>
        <div className="row mt-4">
            <label>Description:&nbsp;</label>
            <input disabled={!editMode} type="text" value={description} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setDescription(e.target.value)} />
        </div>

        <div className="row mt-4">
        <label htmlFor="categoryID">Category:</label>&nbsp;<select disabled={!editMode} id="categoryID" onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setCategoryID(e.target.value)} defaultValue={categoryID}>
      {
        Array.isArray(categories) && categories.map((category:Category)=>{
          return <option value={category.categoryID} key={category.categoryID}>{category.categoryName}</option>
        })
      }
      </select>
        </div>

        <div className="row mt-4">
        <label htmlFor="measuredBy">Measured by:</label>&nbsp;<select disabled={!editMode} id="measuredBy" onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setMeasuredBy(e.target.value)} defaultValue={measuredBy}>
        <option value="Kilogram" key="1">Kilogram</option>
        <option value="Litre" key="2">Litre</option>
        <option value="Number" key="3">Number</option>
        </select>
        </div>

        <div className="row mt-4">
        <label htmlFor="unitPrice">Price:&nbsp;</label>&nbsp;<input disabled={!editMode} id="unitPrice" placeholder="Unit Price" value={unitPrice} onChange={(event)=>setUnitPrice(event?.target.value)} type="text"/>
        </div>

        <div className="column mt-4 ml-4">
            <Image
loader={srcLoader}
                src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
                alt="Description of the image"

                width={250} 
                height={100} 
            />
            {
                editMode ? <div className="row mt-4">
                <label>Change Image (if preferred)</label>
                <input type="file" onChange={handleFileChange} id="fileToUpload"/>
            </div>:null
            }
        </div>

        {
            editMode?
            <div className="column">
                <button onClick={()=>updateProductData()} className="mt-4 bg-green-500 hover:bg-green-700  text-white font-bold py-2 px-4 rounded w-full">Update Data</button>
                <button onClick={()=>setEditMode(false)} className="mt-4 bg-gray-500 hover:bg-gray-700 border-black border-2 text-black font-bold py-2 px-4 rounded w-full">Cancel Editing</button>
            </div>
            :<button onClick={()=>setEditMode(true)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded w-full">Edit Product</button>
        }
    </div>
  );

};

export default function Page() {
  return <Suspense>
    <ToBeSuspended/>
  </Suspense>
  
}