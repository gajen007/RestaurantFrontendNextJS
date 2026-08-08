'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
//import { Authenticate } from '@/app/globals/Authenticate';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [categoryName,setCategoryName] = useState("");
  const [description,setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0]; // Get the selected file
    if (file) {
        setSelectedFile(file);
    } else {
        setSelectedFile(null);
    }
  };

  const submitCategory = (event) =>{
    event.preventDefault();
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }
    const fd = new FormData();
    fd.append('categoryName',categoryName);
    fd.append('description',description);
    fd.append('fileToUpload',selectedFile);
    fetch(ApiEndPoint + 'product/addNewProductCategory', {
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
      <form onSubmit={submitCategory}>
      <input placeholder="Category Name" value={categoryName} onChange={(event)=>setCategoryName(event?.target.value)} type="text" id="categoryName"/><br/><br/>
      <input placeholder="Description" value={description} onChange={(event)=>setDescription(event?.target.value)} type="text" id="description"/><br/><br/>
      <input type="file" onChange={handleFileChange} id="fileToUpload"/><br/>
      <button type="submit" className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" >Add Category</button>
      </form>
    </div>
  );
}