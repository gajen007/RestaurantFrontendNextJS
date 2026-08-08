'use client'
import { FormEvent, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import CartItem from './CartItem';
import { convertPrice } from '@/app/globals/convertPrice';

import "./style.css";

export default function DetailedCart() {
    const router = useRouter();
    const [orderSubmission,setOrderSubmission] = useState(false);
    const [customerName,setCustomerName] = useState<string>("");
    const [customerPhone,setCustomerPhone] = useState<string>("");
    const [customerAddress,setCustomerAddress] = useState<string>("");
    const [customerEmail,setCustomerEmail] = useState<string>("");
    const [serveType] = useState('pickUp');
    const [serveTime,setServeTime] = useState<string>("");
    const [cartItems,setCartItems] = useState<[]>([]);
    const [totalValue,setTotalValue] = useState<string>("");
    
    interface cartRow{
        key: string;
        product: {
            node:{
                databaseId: number;
                description: string;
                id: string;
                image: {sourceUrl: string};
                name: string;
            }
        };
        quantity:number;
        total:string;
    }

    const proceedThisItemRemoval = async (itemID:string) =>{
        if(confirm("Remove this item from Cart ?")){
            const REMOVE_FROM_CART = `
      mutation RemoveFromCart($input: RemoveItemsFromCartInput!) {
        removeItemsFromCart(input: $input) {
          cart {
            total
            subtotal
            contents {
              nodes {
                key
                quantity
                total
                product {
                  node {
                    id
                    databaseId
                    name
                    image {
                      sourceUrl
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    try {
      const session = localStorage.getItem('woo-session');
      
      const response = await fetch(ApiEndPoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
        },
        body: JSON.stringify({
          query: REMOVE_FROM_CART,
          variables: {
            input: {
              keys: [itemID], // This mutation expects an array of strings
            },
          },
        }),
      });

      const result = await response.json();

      if (result.data?.removeItemsFromCart) {
        const updatedCart = result.data.removeItemsFromCart.cart;
        
        // 1. Update the cart items list
        setCartItems(updatedCart.contents.nodes);
        
        // 2. Update the total value
        setTotalValue(updatedCart.total);
        
        console.log("Item removed and totals updated.");
      }
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
        }
    }


    const sendOrder = async (e:FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        const sessionToken = localStorage.getItem('woo-session');

        // Map your local cartData to the format WooGraphQL expects (LineItemInput)
        const CHECKOUT_MUTATION = `
        mutation Checkout($input: CheckoutInput!) {
          checkout(input: $input) {
            order {
              databaseId
              total
              status
            }
            result
          }
        }
    `;

        const mutationVariables = {
input: {
    // 1. Billing is usually required
    billing: {
      firstName: customerName || "Guest",
      lastName: "LASTNAME", // Some versions require a last name string
      address1: customerAddress,
      city: "Toronto",      // Check if these are required in your WC settings
      country: "CA",         // Use 2-letter ISO code
      email: customerEmail,
      phone: customerPhone,
    },
    // 2. Shipping (Even if it's the same as billing, some schemas want it)
    shipping: {
      firstName: customerName || "Guest",
      address1: customerAddress,
      city: "Toronto",
      country: "CA",
    },
    paymentMethod: "cod", // Ensure this slug matches your WC settings exactly
    isPaid: false,
    customerNote: `Type: ${serveType}, Time: ${serveTime}`
  }
        };

/*
1. Verify the Slug
Go to WooCommerce > Settings > Payments. Look for the ID column (you might need to click into the "Cash on Delivery" settings to see it in the URL).

Common IDs: cod, bacs (Bank Transfer), cheque.

Crucial: Ensure the toggle for that payment method is set to Enabled.

2. Check "Restricted" Payment Methods
WooCommerce sometimes hides payment methods if it thinks they aren't applicable. Since you are in Toronto, CA, if you have shipping zones set up that exclude "COD" for Canada, the API will reject it.

The "Quick Fix" for Testing:
In your WordPress dashboard, go to the Cash on Delivery settings and ensure "Enable for shipping methods" is either empty (which means all) or includes the shipping methods you are using.
*/

    try {
        const response = await fetch(ApiEndPoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // This is the "glue" that connects the request to your cart
                ...(sessionToken ? { 'woocommerce-session': `Session ${sessionToken}` } : {}),
            },
            body: JSON.stringify({
                query: CHECKOUT_MUTATION,
                variables: mutationVariables
            }),
        });

        const { data, errors } = await response.json();

        if (errors) {
            console.error(errors);
            console.log("Checkout Error: " + errors[0].message);
            return;
        }
        alert("Order placed! ID: " + data.checkout.order.databaseId);
        localStorage.removeItem('woo-session');
        router.push('/');

    } catch (error) {
        console.error("Network Error:", error);
        alert("System Error. Please try again.");
    }

};
    
    const getCartDataFromWooCommerce = async ()=>{
        const query = `
        query GetCart {
  cart {
    contents {
      nodes {
        key
        quantity
        total
        product {
          node {
            id
            databaseId
            name
            description
            image {
              sourceUrl
            }
          }
        }
      }
    }
    total
    subtotal
  }
}
        `;
const session = localStorage.getItem('woo-session');

  const response = await fetch(ApiEndPoint,{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Send the session back to WC
      ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
    },
    body: JSON.stringify({ query }),
  });

  // Capture the session token if the server sends a new one
  const newSession = response.headers.get('woocommerce-session');
  if (newSession) {
    localStorage.setItem('woo-session', newSession);
  }
    const result = await response.json();
        console.log(result.data.cart);
        setCartItems(result.data.cart.contents.nodes);
        setTotalValue(result.data.cart.total);
    };
    
    useEffect(()=>{
        getCartDataFromWooCommerce();
    },[]);

    return (
        <div className='row'>
            <div className='column' style={{marginLeft:10, padding:10}}>
                <button className='bg-lime-400' onClick={()=>{router.push('/')}}>Home</button>
            </div>
            <div className='row'>
            {
                Array.isArray(cartItems) && cartItems.map((item:cartRow)=>{
                    return <CartItem 
                    key={item.key}
                    passingCartItemID={()=>proceedThisItemRemoval(item.key)}
                    itemImage={item.product.node.image.sourceUrl}
                    itemName={item.product.node.name}
                    itemValue={convertPrice(item.total)/item.quantity}
                    itemCount={item.quantity}
                    />
                })
            }
            <div className='row'>
                <span className='totalLabel ml-4 mr-4 mt-4 p-2'>Total Value:&nbsp;{totalValue}</span>
            </div>
            <div>
                {
                    cartItems.length>0&&!orderSubmission?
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
        </div>

    );
  }