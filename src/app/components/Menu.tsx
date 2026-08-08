import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux'
import { logout, selectLoginStatus } from '../redux/auth'
import { useRouter } from 'next/navigation';
import CartComponent from './CartComponent';
export default function Menu() {
    const loginStatus = useSelector(selectLoginStatus);
    const dispatch = useDispatch();
    const router = useRouter();

    const logoutProcess = () =>{
        dispatch(logout());
        router.push('/');
    };

    return (
    <>
    {
        loginStatus?
        <div>
        <Link className='link' href="/pages/MerchantHome">Home</Link>&nbsp;
        <Link className='link' href="/pages/ManageProducts">Products</Link>&nbsp;
        <Link className='link' href="/pages/ManageCategories">Categories</Link>&nbsp;
        <Link className='link' href="/pages/ManageCombos">Combos</Link>&nbsp;
        <button className="submitButton" onClick={() => logoutProcess()}>Logout</button>
        </div>:
        <div className='rowReverse'>
            <Link className='link' href="/pages/Login">Admin Login</Link>
            <CartComponent/>
        </div>
    }
    </>
    );
  }