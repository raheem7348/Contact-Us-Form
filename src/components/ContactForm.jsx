import React from 'react'
import Button from './Button'
import { MdMessage } from "react-icons/md";

const ContactForm = () => {
  return (
    <div className='container contactform'>
      <div className="form">
        <Button/>
        <form >
          <div className="formController">
             <label htmlFor="name">Name</label>
           <input type="text"  name = "name"/>
          </div>

          <div className="formController">
             <label htmlFor="email">Email</label>
           <input type="text"  name = "email"/>
          </div>
          
          <div className="formController">
             <label htmlFor="phone">Contact Number</label>
           <input type="text"  name = "phone"/>
          </div>

          <div className="formController">
             <label htmlFor="address">Address</label>
           <input type="text"  name = "address"/>
          </div>

          <button className='submit-btn'>
                 Sumbit
          </button>
        </form>
      </div>

      <div>
       <img src="/images/24x7.svg" alt="" />
      </div>
    </div>
  )
}

export default ContactForm
