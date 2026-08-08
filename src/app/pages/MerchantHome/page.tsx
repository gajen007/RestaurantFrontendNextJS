'use client'
import Link from 'next/link';
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import OrderGrid from './OrderGrid';
//import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Page() {
  //const router = useRouter();
  const [allOrders,setAllOrders] = useState([]);
  
  const getOrders = async ()=>{
    try {
        await axios.get(ApiEndPoint + 'order/getOrders').then((res:any) => {
          setAllOrders(res.data);
        });

    } catch (e) {
        console.log(e)
    }
  };

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getOrders();
    },[]);

  return (
      <div className='column'>
        {
          Array.isArray(allOrders) && allOrders.map((order:any)=>{
            return <OrderGrid
              key={order.orderID}
              orderID={order.orderID}
              arrivedAt={order.arrivedAt}
              customerName={order.customerName}
              itemsCount={order.itemsCount}
              serveTime={order.serveTime}
              serveType={order.serveType}
              status={order.status}
              totalValue={order.totalValue}
            />
          })
        }
      </div>
  );
}