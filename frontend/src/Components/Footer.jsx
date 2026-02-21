import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:flex-row justify-between gap-14 my-10 mt-10 text-sm]'>
              <div>
                <img  className='mb-5 w-32' src={assets.logo} alt="" />
                <p className='w-ful md:w-2/3 text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
              </div>
            <div>
               <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                  <li>HOME</li>
                  <li>ABOUT US</li>
                  <li>DELIVERY</li>
                  <li>PRIVACY POLICY</li>
               </ul>
          </div>
          <div>
             <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
              <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-232-3443-544</li>
                <li>bhanutyagi4500@gmail.com</li>
              </ul>
          </div>
        </div>  
        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright 2026@ forever.com - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer