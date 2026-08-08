'use client'
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux'
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { login } from '@/app/redux/auth'

export default function Page() {
  const [em,setEmail] = useState("");
  const [pw,setPassword] = useState("kinkiniMinkini");
  const dispatch = useDispatch();
  const router = useRouter();
  
  const loginForm = (e) =>{
    e.preventDefault();
    const fd = new FormData();
    fd.append('userName',em);
    fd.append('passWord',pw);
    fetch(ApiEndPoint + 'general/login', {
        method: 'POST',
        body: fd,
        mode: 'cors', /*No Header required since it is FormData; But Postman required "Content-Type:application/json" header with the Body "x-www-form-urlencoded" */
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
            dispatch(login());
            router.push('MerchantHome');
        }
    })
    .catch((e) => {
        console.log(e);
        alert('CORS Error');
    });
  };

  return (
    <div className="card">
      <form onSubmit={loginForm}>
      <input required={true} placeholder="Type your email" value={em} onChange={(event)=>setEmail(event?.target.value)} type="email" id="em"/><br/><br/>
      <input required={true} placeholder="Type your password" value={pw} onChange={(event)=>setPassword(event?.target.value)} type="password" id="pw"/><br/><br/>
      <button className="mt-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" type="submit">Login</button>
      </form>
    </div>
  );
}
/*
//import Link from 'next/link';

<Link className='link'
href="pages/SignUp"
>SignUp</Link></>

*/