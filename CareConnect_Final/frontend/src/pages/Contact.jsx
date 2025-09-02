import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='max-w-2xl mx-auto mt-10 p-8 rounded-lg shadow-md'>
        <div className='text-center'>
          <h2 className='text-xl font-semibold mb-4'>Get in Touch</h2>
          <p className='text-gray-600 mb-4'>
            Have any questions? Feel free to reach out to us at:
          </p>
          <a 
            href="mailto:careconnect371@gmail.com"
            className='text-primary hover:text-blue-700 text-lg font-medium transition-colors'
          >
            careconnect371@gmail.com
          </a>
        </div>
      </div>
    </div>
  )
}

export default Contact
