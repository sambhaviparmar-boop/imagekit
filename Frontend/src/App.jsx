import React from 'react'
import { Route, Routes } from 'react-router'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {
  return (
    <div className='h-screen'>
     <Routes>
      <Route path='/createpost' element={<CreatePost/>}/>
      <Route path='/feed' element={<Feed />}/>
     </Routes>
    </div>
  )
}

export default App
