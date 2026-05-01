import React from 'react'
import {useForm} from 'react-hook-form'
import { MyStore } from './Mycontext'
import { useContext } from 'react';




const Register = () => {
let {register , handleSubmit , reset}= useForm();
const { setToggle } = useContext(MyStore);




const onSubmit = (d)=>{


const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = [...existingUsers, d];

  localStorage.setItem('user' , JSON.stringify(updatedUsers))
  alert("Registerd Successfully.......")
  setToggle(true)
  reset();
}

  return (
    <div className='h-screen w-screen flex justify-center items-center '>
      <form onSubmit={handleSubmit(onSubmit)} className='h-120 w-90  bg-gray-200 p-6  gap-5'>
        <h4 className='text-2xl flex self-center font-semibold '>Register</h4>
        <h6 className='font-semibold text-xl p-4'>Name</h6>
        <input {...register("name")} className='border-1 p-3' type="text"  placeholder='Enter name'/>

        <h6 className='font-semibold text-xl p-4'>Username</h6>
        <input {...register("username")}className='border-1 p-3 ' type="text" placeholder='Enter Username' />

        <h6 className='font-semibold text-xl p-4'>Password</h6>
        <input {...register("password")}className='border-1 p-3' type="password" placeholder='Enter Password' />

        <button onClick={()=>{onSubmit}} className='bg-blue-500 p-3 cursor-pointer flex '>Register </button>

        <p>Don't have an account? <span onClick={() => {setToggle(true)}} className='text-blue-500 cursor-pointer '>Login here</span></p>
      </form>
    </div>
  )
}

export default Register
