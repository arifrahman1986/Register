import React, { useState } from 'react'
import { Link } from 'react-router'
import { GoEyeClosed } from "react-icons/go"
import { IoEye } from "react-icons/io5";

const Register = () => {
  const [showpass,setShowPass] = useState(false)
  const [userName, setUserName] = useState(null)
  const[email, setEmail]= useState(null)
  const[password, setPassword] = useState(null)
  const[confirmPassword, setConfirmPassword] = useState(null)
  
  const[userNameError, setUserNameError] = useState('border-gray-100')
   const[emailError, setEmailError] = useState('border-gray-100')
    const[passwordError, setPasswordError] = useState('border-gray-100')
     const[confirmPasswordError, setConfirmPasswordError] = useState('border-gray-100')
      

  const handelRegister = (e)=>{
    e.preventDefault()
    
    if(!userName) setUserNameError("border-red-500")
      if(!email) setEmailError("border-red-500")
        if(!password) setPasswordError("border-red-500")
          if(!confirmPassword) setConfirmPasswordError("border-red-500")
      
   


  }
 console.log('border-red-500')
  
  return (
    <>
    <div className='w-full h-screen bg-gray-500 flex justify-center items-center'>

<form onSubmit={handelRegister} className='w-fit bg-amber-200 p-2'>
  <h2 className='text-[32px] flex justify-center '>Sign Up</h2>

                {/*user Name field*/}

  <div>
    <h2 className='text-sm-font-medium text-black'>User Name</h2>
    <input onChange={(e)=> setUserName(e.target.value)}
   className={`w-100 h-10  bg-gray-100 rounded-[5px] outline-0 ml-2 border-4 ${userNameError}`} placeholder = "User Name" type='text'/>

</div>
                  {/*Email field */}
<div>
    <h2 className='text-sm-font-medium text-black border-amber-400'>Email</h2>
    <input onChange={(e)=>setEmail(e.target.value)}
    className={`w-100 h-10  bg-gray-100 rounded-[5px] outline-0 ml-2 border-4 ${emailError}`} placeholder = "Email" type='email'/>

</div>

                    {/* password field*/}

<div className='relative'>
    <h2 className='text-sm-font-medium text-black'>password</h2>
    <input  onChange={(e)=>setPassword(e.target.value)}
    className={`w-100 h-10  bg-gray-100 rounded-[5px] outline-0 ml-2 border-4 ${passwordError}`} placeholder = "password" type={showpass?"text":"password"}/>
    {
showpass?<div  onClick={()=>setShowPass(!showpass)} className='absolute right-[10px] top-[35px]'>< IoEye/></div>:<div onClick={()=>setShowPass(!showpass)} className='absolute right-[10px] top-[35px]'><GoEyeClosed/></div>

}


</div>

                                 {/*confirm password field*/}

<div>
    <h2 className='text-sm-font-medium text-black'>Confirm password</h2>
    <input  onChange={(e)=>setConfirmPassword(e.target.value)}
    className={`w-100 h-10  bg-gray-100 rounded-[5px] outline-0 ml-2 border-4 ${confirmPasswordError}`} placeholder = "confirm password" type={showpass?"text":"password"}/>

</div>
<button className='w-full h-10 bg-black mt-5 text-white rounded-2xl active:scale-[1.05]'>Register</button>
<p>Already have an account? <Link to={"/login"}>Login</Link></p>

</form>


    </div>

{/* test*/}





    </>

  )
}

export default Register