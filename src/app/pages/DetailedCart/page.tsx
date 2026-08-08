'use client'
import { FormEvent, useEffect, useState } from 'react';
import { flushCart, removeFromCart, getCartData } from '@/app/redux/cartSlice'
import { useSelector,useDispatch } from 'react-redux'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CartItem from './CartItem';
import "./style.css";

export default function DetailedCart() {
    const dispatch = useDispatch();
    const router = useRouter();
    const cartData = useSelector(getCartData);
    const [totalValue,setTotalValue] = useState(0.00);
    const [orderSubmission,setOrderSubmission] = useState(false);
    const [customerName,setCustomerName] = useState<string>("");
    const [customerPhone,setCustomerPhone] = useState<string>("");
    const [customerAddress,setCustomerAddress] = useState<string>("");
    const [customerEmail,setCustomerEmail] = useState<string>("");
    //const [serveType, setServeType] = useState('pickUp');
    const [serveType] = useState('pickUp');
    const [serveTime,setServeTime] = useState<string>("");

    interface Item{
        itemID:number;
        itemName:string;
        itemImage:string;
        itemValue:number;
        itemCount:number;
    }

    const calculateTotal = ()=>{
        let t = 0.00;
        const cData = [...cartData];
        cData.map((item:Item)=>{
            t += (item.itemValue*item.itemCount);
        })
        setTotalValue(t);
    };

    const proceedThisItemRemoval = (itemID:number) =>{
        if(confirm("Remove this item from Cart ?")){
            dispatch(removeFromCart(itemID));
        }
        calculateTotal();
    }


    const sendOrder = (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        const fd = new FormData();
        fd.append('customerName',customerName);
        fd.append('customerPhone',customerPhone);
        fd.append('customerAddress',customerAddress);
        fd.append('customerEmail',customerEmail);
        fd.append('encodedData',JSON.stringify(cartData));
        fd.append('serveType',serveType);
        fd.append('serveTime',serveTime);
        
        fetch(ApiEndPoint + 'order/submitOrder', {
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
                dispatch(flushCart());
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
      };
    
    useEffect(()=>{
        calculateTotal();
    },[cartData]);

    return (
        <div>
            {
                Array.isArray(cartData) && cartData.map((item:Item)=>{
                    return <CartItem 
                    key={item.itemID}
                    itemID={item.itemID}
                    passingCartItemID={()=>proceedThisItemRemoval(item.itemID)}
                    itemImage={item.itemImage}
                    itemName={item.itemName}
                    itemValue={item.itemValue}
                    itemCount={item.itemCount}
                    />
                })
            }
            <div className='row'>
                <span className='totalLabel ml-4 mr-4 mt-4 p-2'>Total Value: $&nbsp;{totalValue}</span>
            </div>
            <div>
                {
                    cartData.length>0&&!orderSubmission?
                    <div className='w-full p-2'>
                        <button className="mt-6 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full" onClick={()=>setOrderSubmission(true)} >Checkout&nbsp;<FontAwesomeIcon icon={faCartShopping} /></button>
                    </div>
                    :null                }
            </div>
            {
                orderSubmission?
                <div className='column mt-6'>
                    <form onSubmit={sendOrder}>
                        <div className='row mt-4'>
                            <input className='textInput ml-4' placeholder="Your Name" type="text" value={customerName} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCustomerName(e.target.value)} />
                            </div>
                        <div className='row mt-4'>
                            <input className='textInput ml-4' placeholder="Phone Number" type="number" value={customerPhone} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCustomerPhone(e.target.value)} />
                            </div>
                        <div className='row mt-4'>
                            <input className='textInput ml-4' placeholder="Address (if Delivery)" type="text" value={customerAddress} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCustomerAddress(e.target.value)} />
                            </div>
                        <div className='row mt-4'>
                            <input className='textInput ml-4' placeholder="Email" type="email" value={customerEmail} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCustomerEmail(e.target.value)} />
                        </div>
            {/* //This is Groicery App so serve type is "pickUp"
                        <div className='row mt-4'>
                            <span className='serveTypeSpan ml-4 p-1'><input type="radio" value="pickUp" checked={serveType === 'pickUp'} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setServeType(e.target.value)} />PickUp</span>
                            <span className='serveTypeSpan ml-4 p-1'><input type="radio" value="dineIn" checked={serveType === 'dineIn'} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setServeType(e.target.value)} />Dine-In</span>
                        </div>
            */
            }
                        <div className='row mt-4'>
                            <span className='etLabel'>Pickup Time:</span><input className="etInput" alt="Serving/Delivery Time" type="time" value={serveTime} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setServeTime(e.target.value)} />
                        </div>
                        <div className='row m-4'>
                            <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full" type="submit">Send Order</button>
                        </div>
                        <div className='row m-4'>
                            <button onClick={()=>setOrderSubmission(false)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-black font-bold py-2 px-4 rounded w-full" type="button">Edit Cart</button>
                        </div>
                    </form>
                </div>:null
            }

        </div>
    );
  }