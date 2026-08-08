'use client'
import { FormEvent, useState } from "react";
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux'
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { login } from '@/app/redux/auth'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faKey } from '@fortawesome/free-solid-svg-icons';

import "./style.css"

export default function Page() {
  const [em,setEmail] = useState<string>("");
  const [pw,setPassword] = useState<string>("");
  const dispatch = useDispatch();
  const router = useRouter();
  
  const loginForm = (e:FormEvent<HTMLFormElement>) =>{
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
            router.push('/pages/MerchantHome');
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

  return (
    <div className="loginCard">
      <form onSubmit={loginForm}>
        <div className="column">
          <div className="row mt-4">
            <input className="p-2 w-full" required={true} placeholder="Type your email" value={em} onChange={(event)=>setEmail(event?.target.value)} type="email" id="em"/>
          </div>
          <div className="row mt-4">
            <input className="p-2 w-full" required={true} placeholder="Type your password" value={pw} onChange={(event)=>setPassword(event?.target.value)} type="password" id="pw"/>
          </div>
          <div className="row mt-4">
            <button className="mt-4 w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" type="submit">
              <FontAwesomeIcon size='lg' icon={faKey} />&nbsp;
              Login</button>
          </div>
        </div>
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