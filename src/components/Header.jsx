import React from 'react'
import { FaTasks } from "react-icons/fa";


function Header() {
  return (
    <div className='header'>
      <h1>
        My Tasks <span><FaTasks style={{ color:'gold' }}/></span>
      </h1>
      <p>What would you like to accomplish Toady ?</p>
    </div>
  )
}

export default Header
