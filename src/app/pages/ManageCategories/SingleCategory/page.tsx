'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import ProductGrid from "@/app/pages/ManageProducts/ProductGrid";
export default function Page() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const categoryID  = searchParams.get('categoryID');
    const [categoryName,setCategoryName] = useState("");
    const [imageURL,setImageURL] = useState("");
    const [description,setDescription] = useState("");
    const [productsCount,setProductsCount] = useState("");
    const [editMode,setEditMode] = useState(false);
    const [productsOfThisCategory,setProductsOfThisCategory] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0]; // Get the selected file
        if (file) {
            setSelectedFile(file);
        } else {
            setSelectedFile(null);
        }
      };

    const getSingleCategory = async ()=>{
        try {
            await axios.get(ApiEndPoint + 'product/getSingleCategory?categoryID='+categoryID).then((res:any) => {
                const arrived = res.data;
                setCategoryName(arrived.categoryName);
                setImageURL(arrived.imageURL);
                setDescription(arrived.description);
                setProductsCount(arrived.productsCount);
            });
    
        } catch (e) {
            console.log(e)
        }
      };

    const getProductsOfCategory = async ()=>{
        try {
            await axios.get(ApiEndPoint + 'product/getProductsOfCategory?categoryID='+categoryID).then((res:any) => {
                setProductsOfThisCategory(res.data)
            });
    
        } catch (e) {
            console.log(e)
        }
    };

    const updateCategoryData = () =>{
        if (!selectedFile) {
            alert("Please select a file first.");
            return;
          }
          const fd = new FormData();
          fd.append('categoryID',categoryID);
          fd.append('categoryName',categoryName);
          fd.append('description',description);
          fd.append('fileToUpload',selectedFile);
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
          .catch((e) => {
              console.log(e);
              alert('CORS Error');
          });
    };

    useEffect(()=>{
        getSingleCategory();
        getProductsOfCategory();
    },[]);

  return (
    <div className="column">
        <div className="row"><label>{productsCount}&nbsp;Product(s)</label></div>
        <div className="row">
            <label>Name:&nbsp;</label>
            <input disabled={!editMode} type="text" value={categoryName} onChange={(e)=>setCategoryName(e.target.value)} />
        </div>
        <div className="row">
            <label>Description:&nbsp;</label>
            <input disabled={!editMode} type="text" value={description} onChange={(e)=>setDescription(e.target.value)} />
        </div>
        <div className="column">
            <Image
                src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
                alt="Description of the image"
                width={250} // Required: Width of the image
                height={100} // Required: Height of the image
            />
            <div className="row">
                <label>Change Image (if preferred)</label>
                <input type="file" onChange={handleFileChange} id="fileToUpload"/>
            </div>
        </div>
        {
            editMode?
            <div className="column">
                <button onClick={()=>updateCategoryData()} className="mt-4 bg-green-500 hover:bg-green-700  text-white font-bold py-2 px-4 rounded w-full">Update Data</button>
                <button onClick={()=>setEditMode(false)} className="mt-4 bg-grey-500 hover:bg-grey-700 border-black border-2 text-black font-bold py-2 px-4 rounded w-full">Cancel Editing</button>
            </div>
            :<button onClick={()=>setEditMode(true)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded w-full">Edit Category</button>
        }
        <div className="row">
            {
                Array.isArray(productsOfThisCategory) && productsOfThisCategory.map((product:any)=>{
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
        </div>
    </div>
  );
}