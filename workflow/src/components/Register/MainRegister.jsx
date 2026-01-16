import React from 'react'
import { Link } from 'react-router-dom'
import './css/MainRegister.css'
import { IoLogoFacebook } from "react-icons/io5";
import { AiFillGoogleCircle } from "react-icons/ai";



const MainRegister = () => {
    return (
        <section id='MainRegister'>
            <div id="main-register-box">
                <h1>Register</h1>
                <div className="input-box">
                    <form action="">
                    <input type="text" placeholder='First Name...' required />
                    <input type="email" placeholder='Email...' required />
                    <input type="password" placeholder='Password...' required />
                    <input type="Password" placeholder='Confirm Password...' required />
                    </form>
                </div>
                <button>Register</button>
                <div className="signup-icon">
                    <p><IoLogoFacebook/></p>
                    <p><AiFillGoogleCircle/></p>
                </div>
                <Link to="/login" id='link'>Alreary have an acoount?</Link>
            </div>

        </section>
    )
}

export default MainRegister
