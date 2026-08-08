/*
import Image from "next/image";
        <Image
loader={srcLoader}
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
*/
'use client'

import { FormEvent, useState } from "react";
import { ApiEndPoint } from '@/app/globals/ApiEndPoint';
import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const [nme,setName] = useState<string>("");
  const [em,setEmail] = useState<string>("");
  const [confirmEm,setConfirmEmail] = useState<string>("");
  const [pw,setPassword] = useState<string>("");
  const [confirmPw,setConfirmPassword] = useState<string>("");
  
  const signUp = (e:FormEvent<HTMLFormElement>) =>{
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
    <div className="card rounded-xl">
      <form onSubmit={signUp}>
        
        <div className="row mt-4">
        <input
          className="w-full p-2"
          required={true}
          placeholder="Type your Name"
          value={nme}
          onChange={(event:React.ChangeEvent<HTMLInputElement>) => setName(event?.target.value)}
          type="text"
          id="nme"
        />
        </div>

        <div className="row mt-4">
        <input
          className="w-full p-2"
          required={true}
          placeholder="Type your email"
          value={em}
          onChange={(event:React.ChangeEvent<HTMLInputElement>) => setEmail(event?.target.value)}
          type="email"
          id="em"
        />
        </div>

        <div className="row mt-4">
        <input
          className="w-full p-2"
          required={true}
          placeholder="Re-type your email"
          value={confirmEm}
          onChange={(event:React.ChangeEvent<HTMLInputElement>) => setConfirmEmail(event?.target.value)}
          type="email"
          id="confirmEm"
        />
        </div>

        <div className="row mt-4">
        <input
          className="w-full p-2"
          required={true}
          placeholder="Type your password"
          value={pw}
          onChange={(event:React.ChangeEvent<HTMLInputElement>) => setPassword(event?.target.value)}
          type="password"
          id="pw"
        />
        </div>

        <div className="row mt-4">
        <input
          className="w-full p-2"
          required={true}
          placeholder="Re-type your password"
          value={confirmPw}
          onChange={(event:React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(event?.target.value)}
          type="password"
          id="confirmPw"
        />
        </div>
        
        <div className="row mt-4">
          <button className="mt-4 w-full bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" type="submit">SignUp</button>
        </div>

      </form>
    </div>
  );
}