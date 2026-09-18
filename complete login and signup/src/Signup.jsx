import React from 'react'

const Signup = () => {
    function submitHandler() {
        
    }
  return (
    <div>
        <input type="text" placeholder='enter your username' />
        <input type="email" placeholder='enter your email' />
        <input type="password" placeholder='enter your password' />
        <button onClick={submitHandler} >Submit</button>
    </div>
  )
}

export default Signup