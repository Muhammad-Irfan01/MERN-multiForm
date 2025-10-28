import { useState } from 'react'
import logo from '../assets/logo.png'
import SignUpInfo from '../component/SignUpInfo'
import PersonalInfo from '../component/PersonalInfo'
import OtherInfo from '../component/OtherInfo'
const Form = () => {
  const [page, setPage] = useState(0);
  const [data, setData] = useState({
    username : '',
    
  })

  const title = ["SignUp", "Personal Info", "More Info"]

  const PageDisplay = () =>{
    if(page === 0){
      return <SignUpInfo />
    }else if(page === 1){
      return <PersonalInfo />
    }else{
      return <OtherInfo />
    }
  }
  return (
    <div className='bg-gradient-to-r from-slate-100 to-red-600 w-full h-full py-28 space-y-4'>
        progress bar
        <div className='flex justify-center'>
          <img src={logo} className='h-20 w-auto' alt="" />
        </div>

        <div className='flex justify-center text-xl font-bold text-2xl'>
          {title[page]}
        </div>

        <div className='bg-white flex mx-auto justify-start py-4 rounded-md w-full md:w-1/3'>
          <div className='px-10'>
            hello
            <div>{PageDisplay()}</div>
              <div className='flex justify-center gap-4 py-6'>
                <button
                disabled={page === 0}
                onClick={() => setPage((currPage) =>currPage - 1) }
                className='focus:ring-offset-2 bg-[#bf202f] text-white px-16 hover:bg-indigo-700 py-2 cursor-pointer border border-transparent rounded-md text-sm'>Prev</button>
                <button
                onClick={(e) =>{
                  if(page == title.length - 1){
                    alert('Form Submitted')
                  }else{
                    setPage((currPage) => currPage + 1)
                  }
                }} 
                className='focus:ring-offset-2 bg-[#bf202f] text-white px-16 hover:bg-indigo-700 py-2 cursor-pointer border border-transparent rounded-md text-sm'>{page === title.length - 1 ? 'Submit' : 'Next'}</button>
              </div>
          </div>
        </div>
        
    </div>
  )
}

export default Form