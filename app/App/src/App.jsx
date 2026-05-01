import React, { useContext } from 'react'
import Login from './Components/Login'
import Register from './Components/Register'
import { MyStore } from './Components/MyContext'

const App = () => {

   const {toggle ,setToggle} = useContext(MyStore);
  
  return (
    <div>

{
  toggle ? <Login /> : <Register />
}
     
    </div>
  )
}

export default App
