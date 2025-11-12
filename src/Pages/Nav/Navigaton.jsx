import React from 'react'

const Navigaton = () => {
  return (
    <div className='flex bg-white border-2 border-red-900 justify-between'>
      <div className='ml-20'>
        <span className='font-bold'>Coders</span>
        <span className='text-red-900  '> Gym</span>
      </div>
      <div>
        <ul className='flex gap-6 text-gray-600'>
          <li  className='cursor-pointer '>Home</li>
          <li className='cursor-pointer '>Trainer</li>
          <li className='cursor-pointer '>Prgram</li>
          <li className='cursor-pointer '>Blogs</li>
          <li className='cursor-pointer '>Pricing</li>
        </ul>
      </div>
      <div className='mr-20'>
        <button>search</button>
        <button>cart</button>
        <button>Login</button>
      </div>
    </div>
  );
}

export default Navigaton