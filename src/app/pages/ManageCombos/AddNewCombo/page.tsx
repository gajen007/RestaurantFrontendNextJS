'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
//import { Authenticate } from '@/app/globals/Authenticate';
import { useRouter } from 'next/navigation';
import ProductThumbnail from "./productThumbnail";
import axios from "axios";
export default function Page() {
  const router = useRouter();
  const [allProducts,setAllProducts] = useState([]);
  const [comboName,setComboName] = useState("");
  const [comboPrice,setComboPrice] = useState("");
  const [description,setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [clickedProductIds,setClickedProductIds] = useState([]);

  const getAllProducts = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'product/getAllProducts').then((res) => {
            setAllProducts(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllProducts();
    },[]);

  const handleFileChange = (event) => {
    const file = event.target.files[0]; // Get the selected file
    if (file) {
        setSelectedFile(file);
    } else {
        setSelectedFile(null);
    }
  };

  const toggleProductToCombo = (pId:never) =>{
    const temp =[...clickedProductIds];
    if(!temp.includes(pId)){
        temp.push(pId);
        setClickedProductIds(temp);
    }
    else{
        setClickedProductIds(temp.filter(e=>e!==pId));
    }
  };

  const submitCombo = (event) =>{
    event.preventDefault();
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }

    const selectedProducts = [];
    clickedProductIds.map((pid)=>{
        selectedProducts.push({productID:pid,productCount:1})
    })

    const fd = new FormData();
    fd.append('comboName',comboName);
    fd.append('comboPrice',comboPrice);
    fd.append('description',description);
    fd.append('encodedProducts',JSON.stringify(selectedProducts));
    fd.append('fileToUpload',selectedFile);
    fetch(ApiEndPoint + 'combo/addCombo', {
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
    //Authenticate(); //runs twice; WHY ?
    },[]);

  return (
    <div className="card">
      <form onSubmit={submitCombo}>
      <input placeholder="Combo Name" value={comboName} onChange={(event)=>setComboName(event?.target.value)} type="text" id="comboName"/><br/><br/>
      <input placeholder="Description" value={description} onChange={(event)=>setDescription(event?.target.value)} type="text" id="description"/><br/><br/>
      <input placeholder="Price" value={comboPrice} onChange={(event)=>setComboPrice(event?.target.value)} type="number" id="comboPrice"/><br/><br/>
      <input type="file" onChange={handleFileChange} id="fileToUpload"/>
      {
        Array.isArray(allProducts) && allProducts.map((p:any)=>{
            return <div key={p.productID} onClick={()=>toggleProductToCombo(p.productID)}>
            <ProductThumbnail
                clicked={clickedProductIds.includes(p.productID)}
                productName={p.productName}
                imageURL={p.imageURL}
            />
            </div>
        })
      }
      <button type="submit" className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" >Add Combo</button>
      </form>
    </div>
  );
}