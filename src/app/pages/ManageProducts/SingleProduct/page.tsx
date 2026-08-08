'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';

export default function Page() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const productID  = searchParams.get('productID');
    const [productName,setProductName] = useState("");
    const [categoryID,setCategoryID] = useState("");
    const [categories,setCategories] = useState([]);
    const [measuredBy,setMeasuredBy] = useState("");
    const [unitPrice,setUnitPrice] = useState("");
    const [imageURL,setImageURL] = useState("");
    const [description,setDescription] = useState("");
    const [editMode,setEditMode] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        const file = event.target.files[0]; // Get the selected file
        if (file) {
            setSelectedFile(file);
        } else {
            setSelectedFile(null);
        }
      };

    const getSingleProductOnly = async ()=>{
        try {
            await axios.get(ApiEndPoint + 'product/getSingleProductOnly?productID='+productID).then((res:any) => {
                const arrived = res.data;
                setProductName(arrived.productName);
                setCategoryID(arrived.categoryID);
                setMeasuredBy(arrived.measuredBy);
                setUnitPrice(arrived.unitPrice);
                setImageURL(arrived.imageURL);
                setDescription(arrived.description);
            });
    
        } catch (e) {
            console.log(e)
        }
      };

      const getAllCategories = async ()=>{
        try {
            await axios.get(ApiEndPoint + 'product/getAllCategories').then((res) => {
              setCategories(res.data);
            });
    
        } catch (e) {
            console.log(e)
        }
      };

    const updateProductData = () =>{
        if (!selectedFile) {
            alert("Please select a file first.");
            return;
          }
          const fd = new FormData();
          fd.append('productID',productID);
          fd.append('categoryID',categoryID);
          fd.append('productName',productName);
          fd.append('description',description);
          fd.append('unitPrice',unitPrice);
          fd.append('measuredBy',measuredBy);
          fd.append('fileToUpload',selectedFile);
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
          .catch((e) => {
              console.log(e);
              alert('CORS Error');
          });
    };

    useEffect(()=>{
        getSingleProductOnly();
        getAllCategories();
    },[]);

  return (
    <div className="column">
        <div className="row">
            <label>Name:&nbsp;</label>
            <input disabled={!editMode} type="text" value={productName} onChange={(e)=>setProductName(e.target.value)} />
        </div>
        <div className="row">
            <label>Description:&nbsp;</label>
            <input disabled={!editMode} type="text" value={description} onChange={(e)=>setDescription(e.target.value)} />
        </div>

        <div className="row">
        <label htmlFor="categoryID">Category:</label>&nbsp;<select disabled={!editMode} id="categoryID" onChange={(e)=>setCategoryID(e.target.value)} defaultValue={categoryID}>
      {
        Array.isArray(categories) && categories.map((category:any)=>{
          return <option value={category.categoryID} key={category.categoryID}>{category.categoryName}</option>
        })
      }
      </select>
        </div>

        <div className="row">
        <label htmlFor="measuredBy">Measured by:</label>&nbsp;<select disabled={!editMode} id="measuredBy" onChange={(e)=>setMeasuredBy(e.target.value)} defaultValue={measuredBy}>
        <option value="Kilogram" key="1">Kilogram</option>
        <option value="Litre" key="2">Litre</option>
        <option value="Number" key="3">Number</option>
        </select>
        </div>

        <div className="row">
        <label htmlFor="unitPrice">Price:&nbsp;</label>&nbsp;<input disabled={!editMode} id="unitPrice" placeholder="Unit Price" value={unitPrice} onChange={(event)=>setUnitPrice(event?.target.value)} type="text" id="unitPrice"/>
        </div>

        <div className="column">
            <Image
                src={`${ImageBaseURL}${imageURL}`} // Path to your image (relative to public/ or an external URL)
                alt="Description of the image"
                width={250} // Required: Width of the image
                height={100} // Required: Height of the image
            />
            {
                editMode ? <div className="row">
                <label>Change Image (if preferred)</label>
                <input type="file" onChange={handleFileChange} id="fileToUpload"/>
            </div>:null
            }
        </div>

        {
            editMode?
            <div className="column">
                <button onClick={()=>updateProductData()} className="mt-4 bg-green-500 hover:bg-green-700  text-white font-bold py-2 px-4 rounded w-full">Update Data</button>
                <button onClick={()=>setEditMode(false)} className="mt-4 bg-grey-500 hover:bg-grey-700 border-black border-2 text-black font-bold py-2 px-4 rounded w-full">Cancel Editing</button>
            </div>
            :<button onClick={()=>setEditMode(true)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded w-full">Edit Product</button>
        }
    </div>
  );
}