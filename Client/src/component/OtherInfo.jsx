import React from 'react'

const OtherInfo = () => {
  return (
    <div className='space-y-2'>
        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Phone Number</label>
          <input type="text" id='phone-number' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>

        <div className='space-y-1'>
          <label className='text-sm font-medium text-gray-700'>Favorite Food</label>
          <input type="text" id='email' className='w-full p-2 border border-gray-400 focus:border-indigo-500 rounded-md placeholder:text-gray-400 appearance-none'/>
        </div>
    </div>
  )
}

export default OtherInfo