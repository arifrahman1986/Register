import React from 'react'
import { Link } from 'react-router'
import { useState } from 'react'
import axios from 'axios'
import Cookies from 'js-cookie'

const Login = () => {

const [formData, setFormData]= useState({username:null, password:null})
const [errors, setErrors]= useState({usernameError:"border-gray-100", passwordError:"border-gray-100"})

const handelLogin= (e)=>{
e.preventDefault()
if(!formData.username) setErrors((prev)=>({...prev, usernameError:"border-red-500"}))
  if(!formData.password)return setErrors((prev)=>({...prev, passwordError:"border-red-500"}))
    axios.post('https://api.freeapi.app/api/v1/users/login, formData', { headers: {accept: 'application/json', 'content-type': 'application/json'},} )
.then((res)=>{

  Cookies.set('accessToken',"my token")
})
.catch((err)=>console.log(err))
}

  return (
    <>
    <div className='w-full h-screen bg-gray-500 flex justify-center items-center'>

<form onSubmit={handelLogin} className='w-fit bg-amber-200 p-2'>
  <h2 className='text-[32px] flex justify-center '>Sign In</h2>
  <div>
    <h2 className='text-sm-font-medium text-black'>User Name</h2>
    <input onChange={(e)=>{
setErrors((prev)=>({...prev, usernameError:"border-gray-100"}))
setFormData((prev)=>(

  {...prev, username:e.target.value}
))

    }}
    className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-0 ml-2 border-3 ${errors.usernameError}`} placeholder = "User Name" type='text'/>

</div>
<div>
    <h2 className='text-sm-font-medium text-black'>Email</h2>
    <input className='w-100 h-10 bg-gray-100 rounded-[5px] outline-0 ml-2' placeholder = "Email" type='email'/>

</div>
<div>
    <h2 className='text-sm-font-medium text-black'>password</h2>
    <input onChange={(e)=>{
setErrors((prev)=>({...prev, passwordError:"border-gray-100"}))
setFormData((prev)=>(

  {...prev, password:e.target.value}
))

    }}
    className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-0 ml-2 border-3 ${errors.passwordError}`} placeholder = "password" type='password'/>

</div>

<button className='w-full h-10 bg-black mt-5 text-white rounded-2xl active:scale-[1.05]'>Login</button>
<p>Don't have an account? <Link to={"/"}>Register</Link></p>

</form>


    </div>







    </>

  )
}

export default Login