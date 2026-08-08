'use client'
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation';
import { getCartData } from '@/app/redux/cartSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faKey, faHome, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { redirect } from 'next/navigation';
import { HomeURL } from '@/app/globals/HomeURL'
import './style.css'

export default function UserMenu() {
  const router = useRouter();
  const cartData = useSelector(getCartData);
  const [itemsInCart,setItemsInCart] = useState(0);
  
  useEffect(()=>{
    setItemsInCart(cartData.length);
    },[cartData]);

  const menuClick = (routeString:string) =>{
    router.push('/pages/'+routeString);
  };

  return (
    <nav className="bg-black p-4 z-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between">
        <div
          className="md:flex md:items-center md:w-auto w-full"
        >
          <ul className="flex flex-row md:flex-row md:justify-end md:items-center text-base font-medium text-white">
                  <li className="py-2 px-4 navLink" onClick={ ()=>redirect(HomeURL) }>
                    <FontAwesomeIcon color='yellow' icon={faHome}/>&nbsp;Home</li>
                  <li className="py-2 px-4 navLink" onClick={ ()=>menuClick("DetailedCart")}>
                    <FontAwesomeIcon color='yellow' icon={faShoppingCart}/>&nbsp;Cart&nbsp;({itemsInCart})</li>
                  <li className="py-2 px-4 navLink" onClick={ ()=>menuClick("Login")}>
                    <FontAwesomeIcon color='yellow' icon={faKey}/>&nbsp;Login</li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

/*
<Link href="/pages/Login" onClick={()=>setIsMobileMenuOpen(false)}>Login</Link>
*/