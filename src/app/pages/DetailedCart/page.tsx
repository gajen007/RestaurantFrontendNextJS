'use client'
import { useEffect, useState } from 'react';
import { flushCart, removeFromCart, getCartData } from '@/app/redux/cartSlice'
import { useSelector,useDispatch } from 'react-redux'
import Image from 'next/image';
import { ImageBaseURL } from '@/app/globals/ImageBaseURL';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faTrash } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';

export default function DetailedCart() {
    const dispatch = useDispatch();
    const router = useRouter();
    const cartData = useSelector(getCartData);
    const [totalValue,setTotalValue] = useState(0.00);
    const [orderSubmission,setOrderSubmission] = useState(false);
    const [customerName,setCustomerName] = useState("");
    const [customerPhone,setCustomerPhone] = useState("");
    const [customerAddress,setCustomerAddress] = useState("");
    const [customerEmail,setCustomerEmail] = useState("");
    
    const [serveType, setServeType] = useState('');

    const [serveTime,setServeTime] = useState("");

    const calculateTotal = ()=>{
        let t = 0.00;
        const cData = [...cartData];
        cData.map((item:any)=>{
            t += (parseFloat(item.itemValue)*parseInt(item.itemCount));
        })
        setTotalValue(t);
    };

    const removeItemFromCart = (productID:string) =>{
        if(confirm("Remove this item from Cart ?")){
            dispatch(removeFromCart(productID));
        }
        calculateTotal();
    }

    const handleServeTypeChange = (event) => {
      setServeType(event.target.value);
    };

      const sendOrder = (e) =>{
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
                router.push('/');
            }
        })
        .catch((e) => {
            console.log(e);
            alert('CORS Error');
        });
      };
    
    useEffect(()=>{
        calculateTotal();
    },[cartData]);

    return (
        <div>
            {
                Array.isArray(cartData) && cartData.map((item:any)=>{
                    return <div key={item.itemID} className='row'>
                        <Image
                                src={`${ImageBaseURL}${item.itemImage}`}
                                alt='added Product'
                                width={50}
                                height={50}
                        />&nbsp;
                        <span>{item.itemName}</span>&nbsp;
                        <span>$&nbsp;{item.itemValue}</span>&nbsp;X&nbsp;
                        <span>{item.itemCount}</span>&nbsp;
                        <span>=&nbsp;{(parseFloat(item.itemValue)*parseInt(item.itemCount)).toString()}</span>&nbsp;
                        <button onClick={()=>removeItemFromCart(item.itemID)} className='mt-4 bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded'>
                            <FontAwesomeIcon icon={faTrash} />
                        </button>
                        </div>
                })
            }
            <div className='rowReverse'>
                <label>Total: $&nbsp;{totalValue}</label>
            </div>
            <div>
                {
                    cartData.length>0?
                    <button 
                    className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full"
                    onClick={()=>setOrderSubmission(true)}
                    >
                    Checkout&nbsp;<FontAwesomeIcon icon={faCartShopping} />
                </button>:<Link className='link' href="/">Home</Link>
                }
            </div>
            {
                orderSubmission?
                <div className='row'>
                    <form onSubmit={sendOrder}>
                        <input placeholder="Your Name" type="text" value={customerName} onChange={(e)=>setCustomerName(e.target.value)} /><br/><br/>
                        <input placeholder="Phone Number" type="number" value={customerPhone} onChange={(e)=>setCustomerPhone(e.target.value)} /><br/><br/>
                        <input placeholder="Address (if Delivery)" type="text" value={customerAddress} onChange={(e)=>setCustomerAddress(e.target.value)} /><br/><br/>
                        <input placeholder="Email" type="email" value={customerEmail} onChange={(e)=>setCustomerEmail(e.target.value)} /><br/><br/>
                            <label><input type="radio" value="pickUp" checked={serveType === 'pickUp'} onChange={handleServeTypeChange} />PickUp</label>&nbsp;&nbsp;
                            <label><input type="radio" value="dineIn" checked={serveType === 'dineIn'} onChange={handleServeTypeChange} />Dine-In</label><br/><br/>
                        <label>Expected Time</label>&nbsp;<input alt="Serving/Delivery Time" type="time" value={serveTime} onChange={(e)=>setServeTime(e.target.value)} /><br/>
                        <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full" type="submit">Send Order</button>
                        <button onClick={()=>setOrderSubmission(false)} className="mt-4 bg-orange-500 hover:bg-orange-700 text-black font-bold py-2 px-4 rounded w-full" type="button">Edit Cart</button>
                    </form>
                </div>:null
            }

        </div>
    );
  }

  


