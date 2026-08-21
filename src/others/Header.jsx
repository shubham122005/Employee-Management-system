import React from 'react'

function Header(props) {

  const logOutuser = () => {
    localStorage.removeItem('loggedInUser')
    window.location.reload()//
  }
  return (
    <div className='text-white flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>
        Hello <br />
        <span className='text-3xl font-semibold'>
          {props.data?.firstName} 👋
        </span>
      </h1>
      <button
        onClick={logOutuser}
        className='bg-red-600 px-5 py-2 text-lg font-medium text-white rounded-sm'>
        Log Out
      </button>
    </div>
  )
}

export default Header