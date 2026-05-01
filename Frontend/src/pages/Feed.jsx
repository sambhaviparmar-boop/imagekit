import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Feed = () => {
    const [posts, setPosts] = useState([
        {
            _id: 1,
            image: "https://plus.unsplash.com/premium_photo-1681140029699-ee43ba816894?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            caption: "My fav view"
        }

    ])

    useEffect(() => {
      
        axios.get("http://localhost:3000/post")
        .then((res)=>{
            setPosts(res.data.post)
        })
    }, [])
    
  return (
  <section className='h-screen'>
      {
        posts.length > 0 ? (
            posts.map( (post) => (
              <div  className='h-[50%] p-3 border-2'>
                <img className='h-[40%] w-[15%] ' src={post.image} alt={post.caption} />
                <p>{post.caption}</p>
              </div>
            ))
        ) : (
            <h1>No post available</h1>
        )
      }
</section>
  )
  
}

export default Feed
