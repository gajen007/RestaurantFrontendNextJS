'use client'
import { useEffect, useState, Suspense } from "react";
//import { useRouter } from 'next/navigation';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import axios from "axios";
import { useSearchParams } from 'next/navigation';
import ProductRowInOrder from "./ProductRowInOrder";
import OrderStatusSpan from "./OrderStatusSpan";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle, faDollarSign, faEnvelope, faPhone, faAt } from '@fortawesome/free-solid-svg-icons';

const ToBeSuspended = ()=>{

    const searchParams = useSearchParams();
    const [orderID,setOrderID]  = useState<string>("");
    const [customerName,setCustomerName] = useState<string>("");
    const [customerPhone,setCustomerPhone] = useState<string>("");
    const [customerAddress,setCustomerAddress] = useState<string>("");
    const [customerEmail,setCustomerEmail] = useState<string>("");
    const [totalValue,setTotalValue] = useState<string>("");
    const [listedProducts,setListedProducts] = useState([]);
    const [orderStatus,setOrderStatus] = useState<string>("");
    
    interface Order {
        orderID:string;
        arrivedAt:string;
        customerName:string;
        customerPhone:string;
        itemsCount:string;
        serveTime:string;
        serveType:string;
        status:string;
        totalValue:string;
        customerAddress:string;
        customerEmail:string;
        listedProducts: [];
      }

    const getSingleOrder = async (oID:string)=>{
        try {
            await axios.get<Order>(ApiEndPoint + 'order/getSingleOrder?orderID='+oID).then((res) => {
                const arrived = res.data;
                setCustomerName(arrived.customerName);
                setCustomerPhone(arrived.customerPhone);
                setCustomerAddress(arrived.customerAddress);
                setCustomerEmail(arrived.customerEmail);
                setOrderStatus(arrived.status);
                setTotalValue(arrived.totalValue);
                setListedProducts(arrived.listedProducts);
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

      const responseOrder = (choice:string) =>{
            const fd = new FormData();
            if(orderID){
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
            }
            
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
        const someValue: string | null = searchParams.get('orderID');
        if (someValue !== null) {
            setOrderID(someValue);
        }
      },[searchParams]);

      useEffect(() => {
        const someValue: string | null = searchParams.get('orderID');
        if (someValue !== null) {
            getSingleOrder(someValue);
        }
      }, [searchParams]);

    interface Product {
        productID:string;
        productName:string;
        unitPrice:string;
        imageURL:string;
        categoryName:string;
        description:string;
        quantity:number;
      }

  return (
    <div className="column">
        <div className="column">
            {
                Array.isArray(listedProducts) && listedProducts.map((product:Product)=>{
                    return <ProductRowInOrder 
                        key={product.productID}
                        productID={parseInt(product.productID)}
                        productName={product.productName}
                        imageURL={product.imageURL}
                        unitPrice={product.unitPrice}
                        quantity={product.quantity.toString()}
                    />
                })
            }
        </div>
        <div className="row mt-1 p-2"><FontAwesomeIcon size='lg' icon={faUserCircle} />&nbsp;<span>{customerName}</span></div>
        <div className="row mt-1 p-2"><FontAwesomeIcon size='lg' icon={faPhone} />&nbsp;<span>{customerPhone}</span></div>
        <div className="row mt-1 p-2"><FontAwesomeIcon size='lg' icon={faEnvelope} />&nbsp;<span>{customerAddress}</span></div>
        <div className="row mt-1 p-2"><FontAwesomeIcon size='lg' icon={faAt} />&nbsp;<span>{customerEmail}</span></div>
        <div className="row mt-1 p-2"><FontAwesomeIcon size='lg' icon={faDollarSign} />&nbsp;<span>{totalValue}</span></div>
        {
            <div className="row m-4">{renderButtons(orderStatus)}</div>
        }
    </div>
  )
};

export default function Page() {
    return <Suspense>
        <ToBeSuspended/>
    </Suspense>
};