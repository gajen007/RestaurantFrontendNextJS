import { useEffect, useState } from 'react';
import { getCartData } from '../redux/cartSlice'
import { useSelector } from 'react-redux'
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

export default function CartComponent() {
    const cartData = useSelector(getCartData);
    const [itemsInCart,setItemsInCart] = useState(0);
    useEffect(()=>{
        setItemsInCart(cartData.length);
        },[cartData]);
    return (
        <div style={{margin:'0.5%'}}>{
            itemsInCart>0?
            <button className="link">
                <Link href="/pages/DetailedCart">{itemsInCart.toString()}&nbsp;
                    <FontAwesomeIcon icon={faCartShopping} />
        </Link></button>:
            'No Items in Cart'
        }</div>
    );
  }