import React from 'react'

const PersonalInfo = () => {
  return (
    <div>
        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>First Name</label>
          <input type="text" id='firstname' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Last Name</label>
          <input type="text" id='lastname' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Address</label>
          <input type="text" id='address' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>
    </div>
  )
}

export default PersonalInfo