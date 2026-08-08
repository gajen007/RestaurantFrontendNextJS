'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
//import { Authenticate } from '@/app/globals/Authenticate';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Page() {
  const router = useRouter();
  const [categories,setCategories] = useState([]);
  const [productName,setProductName] = useState("");
  const [description,setDescription] = useState("");
  const [categoryID,setCategoryID] = useState("");
  const [unitPrice,setUnitPrice] = useState("");
  const [measuredBy,setMeasuredBy] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

    const getAllCategories = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'product/getAllCategories').then((res) => {
          setCategories(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0]; // Get the selected file
    if (file) {
        setSelectedFile(file);
    } else {
        setSelectedFile(null);
    }
  };

  const submitProduct = (event) =>{
    event.preventDefault();
    const fd = new FormData();
    fd.append('productName',productName);
    fd.append('description',description);
    fd.append('categoryID',categoryID);
    fd.append('unitPrice',unitPrice);
    fd.append('measuredBy',measuredBy);
    fd.append('fileToUpload',selectedFile);
    fetch(ApiEndPoint + 'product/addProduct', {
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
        if (data.result){
          alert("Product is added!");
            router.push('');
        }
    })
    .catch((e) => {
        console.log(e);
        alert('CORS Error');
    });
  };


  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
    },[]);

  return (
    <div className="card">
    <form onSubmit={submitProduct}>
      <input placeholder="Product Name" value={productName} onChange={(event)=>setProductName(event?.target.value)} type="text" id="productName"/><br/><br/>

      <label htmlFor="categoryID">Category:</label>&nbsp;<select id="categoryID" onChange={(e)=>setCategoryID(e.target.value)} value={categoryID}>
        <option value="" key="0">--Select Category--</option>
      {
        Array.isArray(categories) && categories.map((category:any)=>{
          return <option value={category.categoryID} key={category.categoryID}>{category.categoryName}</option>
        })
      }
      </select><br/><br/>

      <label htmlFor="measuredBy">Measured by:</label>&nbsp;<select id="measuredBy" onChange={(e)=>setMeasuredBy(e.target.value)} value={measuredBy}>
        <option value="" key="0">--Select Unit--</option>
        <option value="Kilogram" key="1">Kilogram</option>
        <option value="Litre" key="2">Litre</option>
        <option value="Number" key="3">Number</option>
      </select><br/><br/>


      <input placeholder="Unit Price" value={unitPrice} onChange={(event)=>setUnitPrice(event?.target.value)} type="text" id="unitPrice"/><br/><br/>
      <input placeholder="Description" value={description} onChange={(event)=>setDescription(event?.target.value)} type="text" id="description"/><br/><br/>
      <input type="file" onChange={handleFileChange} id="fileToUpload"/><br/><br/>
      <button type="submit" className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" >Add Product</button>
      </form>
    </div>
  );
}