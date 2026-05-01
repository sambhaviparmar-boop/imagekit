import React from 'react'
import {useForm} from 'react-hook-form'
import { MyStore } from './Mycontext'
import { useContext } from 'react';

const Login = () => {
  let {register , handleSubmit , reset}= useForm();
  const { setToggle } = useContext(MyStore);

  const onSubmit = (d)=>{

   const StoredData = JSON.parse(localStorage.getItem('user')) || []

   if (StoredData.length === 0) {
  alert("No user found. Register first ❌");
  return;
}
  const userFound = StoredData.find(
  (user) =>
    user.name === d.name &&
    user.password === d.password
);

if (userFound) {
  alert("User found ✅");
} else {
  alert("Invalid credentials ❌");
}


  reset();
  setToggle(false)
}

  return (
    <div className='h-screen w-screen flex justify-center items-center '>
       <form  onSubmit={handleSubmit(onSubmit)}  className='h-90 w-90 p-6  bg-gray-200 p-3  gap-5'>
        <h4 className='font-semibold text-2xl p-4 self-center'>Login</h4>
        <h5 className='font-semibold text-xl '>Fullname</h5>
        <input {...register("name")} className='border-1 flex gap-3 px-3 py-4' type="text" placeholder='Enter your name' />

        <h5 className='font-semibold text-xl'>Password</h5>
        <input  {...register("password")} className='border-1 px-3 py-4' type="password" placeholder='Enter your password' />

        <button className='bg-blue-500 px-3 py-4 flex'>Login</button>

        <p>Dont have an account? <span onClick={() => {setToggle(false)}} className='text-blue-800 cursor-pointer'>Register here</span></p>

       </form>
    </div>
  )
}

export default Login
