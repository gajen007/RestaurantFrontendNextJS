'use client'
import { useEffect, useState } from "react";
//import { useRouter } from 'next/navigation';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import ProductRowInOrder from "./ProductRowInOrder";
import OrderStatusSpan from "./OrderStatusSpan";

export default function Page() {
    //const router = useRouter();
    const searchParams = useSearchParams();
    const orderID  = searchParams.get('orderID');
    const [customerName,setCustomerName] = useState("");
    const [customerPhone,setCustomerPhone] = useState("");
    const [customerAddress,setCustomerAddress] = useState("");
    const [customerEmail,setCustomerEmail] = useState("");
    const [totalValue,setTotalValue] = useState("");
    const [listedProducts,setListedProducts] = useState([]);
    const [orderStatus,setOrderStatus] = useState("");
    
    const getSingleOrder = async ()=>{
        try {
            await axios.get(ApiEndPoint + 'order/getSingleOrder?orderID='+orderID).then((res:any) => {
                const arrived = res.data;
                setCustomerName(arrived.customerName);
                setCustomerPhone(arrived.customerPhone);
                setCustomerAddress(arrived.customerAddress);
                setCustomerEmail(arrived.customerEmail);
                setOrderStatus(arrived.status);
                setTotalValue(arrived.totalValue);
                setListedProducts(arrived.listedProducts);
            });
    
        } catch (e) {
            console.log(e);
        }
      };

      const responseOrder = (choice:string) =>{
            const fd = new FormData();
            fd.append('response',choice);
            fd.append('orderID',orderID);
            fetch(ApiEndPoint + 'order/responseOrder', {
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
                    setOrderStatus(choice);
                }
            })
            .catch((e) => {
                console.log(e);
                alert('CORS Error');
            });
      };

      const renderButtons = (orderStatus:string) =>{
        switch (orderStatus) {
            case "New":
                return <>
                    <button onClick={()=>responseOrder('Accepted')} className="mt-4 bg-green-500 hover:bg-green-700  text-white font-bold py-2 px-4 rounded w-full">ACCEPT</button>
                    <button onClick={()=>responseOrder('Denied')} className="mt-4 bg-red-500 hover:bg-red-700  text-white font-bold py-2 px-4 rounded w-full">REJECT</button>
                </>;
            break;

            case "Accepted":
                return <button onClick={()=>responseOrder('Ready')} className="mt-4 bg-blue-500 hover:bg-blue-700  text-white font-bold py-2 px-4 rounded w-full">READY&nbsp;?</button>;
            break;

            case "Ready":
                return <button onClick={()=>responseOrder('Picked')} className="mt-4 bg-orange-500 hover:bg-orange-700  text-black font-bold py-2 px-4 rounded w-full">Picked&nbsp;?</button>;;
            break;

            case "Picked":
                return <OrderStatusSpan orderStatus="Picked" text="Customer Picked the Order"/>;
            break;

            case "Denied":
                return <OrderStatusSpan orderStatus="Denied" text="Order is denied by Merchant"/>;
            break;

            case "Cancelled":
                return <OrderStatusSpan orderStatus="Cancelled" text="Order is Cancelled by Customer"/>;
            break;
        }
      };
            
    useEffect(()=>{
        getSingleOrder();
    },[]);

  return (
    <div className="column">
        <div className="column">
            {
                Array.isArray(listedProducts) && listedProducts.map((product:any)=>{
                    return <ProductRowInOrder 
                        key={product.productID}
                        productID={product.productID}
                        productName={product.productName}
                        imageURL={product.imageURL}
                        unitPrice={product.unitPrice}
                        quantity={product.quantity}
                    />
                })
            }
        </div>
        <div className="row"><label>Customer:</label>&nbsp;<span>{customerName}</span></div>
        <div className="row"><label>Phone:</label>&nbsp;<span>{customerPhone}</span></div>
        <div className="row"><label>Address:</label>&nbsp;<span>{customerAddress}</span></div>
        <div className="row"><label>Email:</label>&nbsp;<span>{customerEmail}</span></div>
        <div className="row"><label>Total:($)</label>&nbsp;<span>{totalValue}</span></div>
        {
            renderButtons(orderStatus)
        }
    </div>
  )
};