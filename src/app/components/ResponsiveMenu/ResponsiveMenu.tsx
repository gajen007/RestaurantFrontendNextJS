'use client'
import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { logout, selectLoginStatus } from '@/app/redux/auth'
import { useRouter } from 'next/navigation';
import { getCartData } from '@/app/redux/cartSlice'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { redirect } from 'next/navigation';
import './style.css'

export default function ResponsiveMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const loginStatus = useSelector(selectLoginStatus);
  const dispatch = useDispatch();
  const router = useRouter();
  const cartData = useSelector(getCartData);
  const [itemsInCart,setItemsInCart] = useState(0);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(()=>{
    setItemsInCart(cartData.length);
    },[cartData]);

  const menuClick = (routeString:string) =>{
    router.push('/pages/'+routeString);
  };

    const logoutProcess = () =>{
      dispatch(logout());
      //redirect('https://kinkiniminkini.com/grocerystore/');
      router.push('/');
    };

  return (
    <nav className="bg-black p-4 z-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between">

        <button
          onClick={toggleMobileMenu}
          type="button"
          className="md:hidden text-white  focus:outline-none focus:ring-2 focus:ring-white"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen ? 'true' : 'false'}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            )}
          </svg>
        </button>

        <div
          className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:flex md:items-center md:w-auto w-full`}
          id="mobile-menu"
        >
          <ul className="flex flex-col md:flex-row md:justify-end md:items-center text-base font-medium text-white">
            {
              loginStatus?
              <>
              <li className="py-2 px-4 navLink" onClick={()=>menuClick("MerchantHome")}>Dashboard</li>
              <li className="py-2 px-4 navLink" onClick={()=>menuClick("ManageProducts")}>Products</li>
              <li className="py-2 px-4 navLink" onClick={()=>menuClick("ManageCategories")}>Categories</li>
            <li onClick={()=>logoutProcess()} className="navLink block py-2 px-4 navLink font-bold">
              <span className='text-red-700'><FontAwesomeIcon size='lg' icon={faLock} />&nbsp;Logout</span>
            </li>
              </>:
              <>
                  <li className="py-2 px-4 navLink" onClick={()=>{setIsMobileMenuOpen(false); redirect('https://kinkiniminkini.com/grocerystore/'); }}>Home</li>
                  <li className="py-2 px-4 navLink" onClick={()=>{setIsMobileMenuOpen(false); menuClick("DetailedCart")}}>Cart&nbsp;({itemsInCart})</li>
                  <li className="py-2 px-4 navLink" onClick={()=>{setIsMobileMenuOpen(false); menuClick("Login")}}>Login</li>
              </>
            }
          </ul>
        </div>
      </div>
    </nav>
  );
}

/*
<Link href="/pages/Login" onClick={()=>setIsMobileMenuOpen(false)}>Login</Link>
*/