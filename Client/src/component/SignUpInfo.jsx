import React from 'react'

const SignUpInfo = () => {
  return (
    <div className='space-y-2'>
        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Username</label>
          <input type="text" id='username' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Email</label>
          <input type="email" id='email' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Password</label>
          <input type="text" id='password' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Confirm Password</label>
          <input type="text" id='cpassword' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>
       
    </div>
  )
}

export default SignUpInfo