'use client'
import Link from 'next/link';
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import ComboGrid from './ComboGrid';
//import { Authenticate } from '@/app/globals/Authenticate';
//import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Page() {
  //const router = useRouter();
  const [combos,setCombos] = useState([]);
  const getAllCombos = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'combo/getAllCombos').then((res) => {
          setCombos(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getAllCombos();
    },[]);

  return (
    <>
      <div className="card">
        <Link className='link' href="ManageCombos/AddNewCombo" >Add New Combo</Link>
      </div>
      {
        Array.isArray(combos) && combos.map((combo:any)=>{
          return <ComboGrid
            key={combo.comboID}
            comboName={combo.comboName}
            imageURL={combo.imageURL}
            comboPrice={combo.comboPrice}
            description={combo.description}
          />
        })
      }
    </>
  );
}