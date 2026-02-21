import React from 'react'
import Title from '../Components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from'../Components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t '>
         <Title text1={'ABOUT '} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row  gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className=' flex flex-col justify-center gap-6   md:w-2/4 text-gray-600'>
            <p> Forever is an online shopping platform dedicated to delivering quality products with convenience and trust.
                We focus on customer satisfaction, secure payments, and fast delivery to make your shopping experience smooth and hassle-free.</p>
            <p>We provide a seamless online shopping experience by offering quality products, secure transactions, and dependable delivery. Our goal is to make shopping stress-free, reliable, and accessible for everyone.</p>
            <b className='text-gray-800'>Our Mission</b>
            <p>Our mission is to make online shopping simple, reliable, and accessible for everyone. We aim to provide quality products, transparent pricing, and a smooth user experience while building long-term trust with our customers through consistent service and care.</p>
          </div>
      </div>
      <div className='text-2xl py-4'>
        <Title text1={'Why'} text2={'CHOOSE US'} />

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
         <div className='border px-10 md:px-16  py-8 sm:py-20  flex flex-col gap-5'>
               <b>Quality Assurance</b>
                <p className='text-gray-600'>We prioritize quality at every step, from product selection to delivery. Our quality assurance process is designed to ensure that each item meets expected standards, so customers receive products that are consistent, dependable, and worth their trust.</p>
         </div>
         <div className='border px-10 md:px-16  py-8 sm:py-20  flex flex-col gap-5'>
               <b>Convenience</b>
                <p className='text-gray-600'>We prioritize convenience by offering a smooth, intuitive platform that allows customers to shop quickly and easily, anytime and anywhere.</p>
         </div>
         <div className='border px-10 md:px-16  py-8 sm:py-20  flex flex-col gap-5'>
               <b>Exceptional Customer Service</b>
                <p className='text-gray-600'>We are dedicated to providing exceptional customer service through responsive support and a customer-first approach that ensures a smooth and satisfying experience.</p>
         </div>
      </div>
       <NewsLetterBox />
    </div>
  )
}

export default About