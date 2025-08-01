import React from 'react'
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";



const Button = () => {
    // console.log(props);
    
  return (
    <>
    <div className='buttons container'>
        <button className='primary-btn'>
            <MdMessage/> VIA SUPPORT CHAT
        </button>
        <button className='primary-btn'>
            <FaPhoneAlt />VIA CALL
        </button>
    </div>

    <div>
        <button className='secondary-btn'>
            <HiMail />VIA EMAIL FORM
        </button>
    </div>
    </>
  )
}

export default Button
