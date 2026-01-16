import React from 'react'
import { Link } from 'react-router-dom'
import SideRegister from '../components/Register/SideRegister'
import MainRegister from '../components/Register/MainRegister'
import '../css/Register.css'


const Register = () => {
  return (
    <section id='Register'>
        <SideRegister />
        <MainRegister />
    </section>
  )
}

export default Register
