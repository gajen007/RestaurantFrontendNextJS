'use client'
import { useEffect, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import OrderGrid from './OrderGrid';
//import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Page() {
  //const router = useRouter();
  const [allOrders,setAllOrders] = useState<Order[]>([]);
  
interface Order {
  orderID:string;
  arrivedAt:string;
  customerName:string;
  itemsCount:string;
  serveTime:string;
  serveType:string;
  status:string;
  totalValue:string;
}

  const getOrders = async ()=>{
    try {
        await axios.get<Order[]>(ApiEndPoint + 'order/getOrders').then((res) => {
          setAllOrders(res.data);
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

  useEffect(()=>{
    //Authenticate(); //runs twice; WHY ?
    getOrders();
    },[]);
interface Order{
  orderID:string;
  arrivedAt:string;
  customerName:string;
  itemsCount:string;
  serveTime:string;
  serveType:string;
  status:string;
  totalValue:string;
}
  return (
      <div className='column'>
        {
          Array.isArray(allOrders) && allOrders.map((order:Order)=>{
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