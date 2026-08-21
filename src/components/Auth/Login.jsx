import React, { use, useState } from 'react'

function Login({ handleLogin }) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Email:-", email)
    console.log("Password:-", password)
    handleLogin(email, password)

    setEmail('')
    setPassword('')


  }
  return (
    <div className=' h-screen w-screen flex justify-center items-center'>
      <div className='border-2 border-emerald-600 p-20 rounded-xl'>
        <form className='flex flex-col items-center justify-center' onSubmit={(e) => {
          submitHandler(e)
        }}>
          <input value={email} onChange={(e) => {
            setEmail(e.target.value)
          }} required className=' border-2 border-emerald-600 font-medium text-white  bg-transparent rounded-full py-3 px-6 text-xl outline-none placeholder:text-gray-400' type="email" placeholder='Enter your Email' />
          <input value={password} onChange={(e) => {
            setPassword(e.target.value)
          }} required className=' border-2 border-emerald-600 font-medium  text-white bg-transparent rounded-full py-3 px-6 mt-3 text-xl outline-none placeholder:text-gray-400' type="password" placeholder='Enter your password' />
          <button className=' text-white mt-5 hover:scale-95 bg-emerald-600 font-semibold hover:bg-emerald-700 rounded-full py-3 px-26 text-xl placeholder:text-white' >Login</button>
        </form>

      </div>

    </div>
  )
}

export default Login