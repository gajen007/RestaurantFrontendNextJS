'use client'
import { useSelector } from 'react-redux'
import { selectLoginStatus } from '@/app/redux/auth'
import UserMenu from "@/app/components/UserMenu/UserMenu";
import AdminMenu from "@/app/components/AdminMenu/AdminMenu";
export default function MenuContainer() {
    const loginStatus = useSelector(selectLoginStatus);
    return (<>
    {
        loginStatus ? <AdminMenu/>:<UserMenu/>
    }
    </>
    );
  }