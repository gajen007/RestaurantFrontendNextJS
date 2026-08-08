/*
import Image from "next/image";
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
*/
'use client'

import { useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [nme,setName] = useState("");
  const [em,setEmail] = useState("");
  const [confirmEm,setConfirmEmail] = useState("");
  const [pw,setPassword] = useState("");
  const [confirmPw,setConfirmPassword] = useState("");
  
  const signUp = (e) =>{
    e.preventDefault();
  if(em===confirmEm&&pw===confirmPw){
    const fd = new FormData();
    fd.append('userName',nme);
    fd.append('passWord',pw);
    fd.append('emailForSignUp',em);
    fetch(ApiEndPoint + 'general/signup', {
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
          router.push('Login');
        }
    })
    .catch((e) => {
        console.log(e);
        alert('CORS Error');
    });
  }
    else{
      if(em!==confirmEm){
        alert('Email isn\'t correctly re-typed!');
      }
      else if(pw!==confirmPw){
        alert('Password isn\'t correctly re-typed!');
      }
      else{
        alert('Both Email & Password are not correctly re-typed!');
      }
    }
  };

  return (
    <div className="card">
      <form onSubmit={signUp}>
        <input
          required={true}
          placeholder="Type your Name"
          value={nme}
          onChange={(event) => setName(event?.target.value)}
          type="text"
          id="nme"
        />
        <br />
        <br />
        <input
          required={true}
          placeholder="Type your email"
          value={em}
          onChange={(event) => setEmail(event?.target.value)}
          type="email"
          id="em"
        />
        <br />
        <br />
        <input
          required={true}
          placeholder="Re-type your email"
          value={confirmEm}
          onChange={(event) => setConfirmEmail(event?.target.value)}
          type="email"
          id="confirmEm"
        />
        <br />
        <br />
        <input
          required={true}
          placeholder="Type your password"
          value={pw}
          onChange={(event) => setPassword(event?.target.value)}
          type="password"
          id="pw"
        />
        <br />
        <br />
        <input
          required={true}
          placeholder="Re-type your password"
          value={confirmPw}
          onChange={(event) => setConfirmPassword(event?.target.value)}
          type="password"
          id="confirmPw"
        />
        <br />
        <br />
        <button
          className="mt-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          type="submit"
        >
          SignUp
        </button>
      </form>
    </div>
  );
}