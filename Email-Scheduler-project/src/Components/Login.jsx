import React, { useState } from 'react'
import "./Login.css"
import google from '../assets/google.png'
import hide from '../assets/hidden.png'
import shows from '../assets/eye.png'
import { motion } from 'framer-motion'

const Login = () => {

    const [show,setShow] = useState (false)


  return (
    <div className='login-page'>
        <div className="login">
            <h3>Login</h3>
            <div  className="google-auth">
                <motion.button whileTap={{scale:0.9}} className='google'><span><img src={google} alt="" /></span>Login with gooogle</motion.button>
           <div className="text">
            <span className="line"></span>or sign up through email<span></span> <span className="line"></span>
           </div>
            </div>

            <div className="email">
                <input type="email" name="email" placeholder='Email Id' id="" />
                <div className="pass">
                <input type={show?"text":"password"} name="password" placeholder='Password' id="" />
                <span onClick={()=>setShow (prev=>!prev)}><img className='pass-img' src={show?shows:hide} alt="" /></span>
                </div>
            </div>
            <motion.button whileTap={{scale:0.9}} className='login-button'>Login</motion.button>
            </div>      
    </div>
  )
}

export default Login
