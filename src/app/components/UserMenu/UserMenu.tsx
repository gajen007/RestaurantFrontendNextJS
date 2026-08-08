'use client'
import React from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faKey } from '@fortawesome/free-solid-svg-icons';
import './style.css'

export default function UserMenu() {
  const router = useRouter();
 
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
                  <li className="py-2 px-4 navLink" onClick={ ()=>menuClick("Login")}>
                    <FontAwesomeIcon color='yellow' icon={faKey}/>&nbsp;Admin Login</li>
          </ul>
        </div>
      </div>
    </nav>
  );
}