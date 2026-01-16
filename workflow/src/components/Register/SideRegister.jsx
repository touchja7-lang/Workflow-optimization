import React from 'react'
import './css/SideRegister.css'
import { BiEnvelope } from "react-icons/bi";
import { BiPhone } from "react-icons/bi";
import { Link } from 'react-router-dom';



const SideRegister = () => {
    return (
        <section id='SideRegister'>
            <div className="side-text-box">
                <p>WE'RE HERE TO HELP YOU</p>
                <h1>You'll comfortable with</h1>
                <h1>Workflow Auto-Post</h1>
            </div>
            <div className="contact-box">
                <div className="email-box">
                    <BiEnvelope className='icon' />
                    <p>pattayapal@pattayapal.com</p>
                </div>

                <div className="tel-box">
                    <BiPhone className='icon' />
                    <p>+66 00 000 0000</p>
                </div>
                <Link style={{ color: "white" }}>Can you try this product for free 7days</Link>
            </div>


        </section>
    )
}

export default SideRegister
