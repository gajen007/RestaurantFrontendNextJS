'use client'
import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
//import { Authenticate } from '@/app/globals/Authenticate';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [categoryName,setCategoryName] = useState<string>("");
  const [description,setDescription] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);


  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0]; // Get the selected file
    if (file) {
      setSelectedFile(file);
    } else {
      setSelectedFile(null);
    }
  };

  const submitCategory = (event: FormEvent<HTMLFormElement>) =>{
    event.preventDefault();
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }
    const fd = new FormData();
    fd.append('categoryName',categoryName);
    fd.append('description',description);
    
    if (selectedFile) {
      fd.append('fileToUpload', selectedFile); // Append only if selectedFile is not null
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

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    },[]);

  return (
    <div className="card rounded-xl">
      <form onSubmit={submitCategory}>
      <input placeholder="Category Name" value={categoryName} onChange={(event)=>setCategoryName(event?.target.value)} type="text" id="categoryName"/><br/><br/>
      <input placeholder="Description" value={description} onChange={(event)=>setDescription(event?.target.value)} type="text" id="description"/><br/><br/>
      <input type="file" onChange={handleFileChange} id="fileToUpload"/><br/>
      <button type="submit" className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" >Add Category</button>
      </form>
    </div>
  );
}