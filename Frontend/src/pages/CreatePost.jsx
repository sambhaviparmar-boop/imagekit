import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';

const CreatePost = () => {
    const navigate = useNavigate()

const handleSubmit = async(e)=>{
e.preventDefault();

const formData = new FormData(e.target);
axios.post("http://localhost:3000/create-post", formData)
.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err)
    alert("error creating post")
})
}

  return (
    <div className='h-screen flex justify-center items-center'>
      <form onSubmit={handleSubmit} className=' shadow-2xl h-[40%] w-[30%] border-2 flex flex-col p-7 gap-4' action="">
        <h1 className='text-xl font-semibold self-center'>Create-post</h1>
        <input className='text-gray-600 flex gap-3 border-1 p-2 cursor-pointer' type="file" name='image' accept='image/*' />
        <input className='w-[100%] p-2 border-1' type="text" name='caption' placeholder='enter caption ' required />
        <button onClick={()=> navigate("/feed")} className='self-center bg-green-400 rounded cursor-pointer w-[25%] p-2' type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default CreatePost
