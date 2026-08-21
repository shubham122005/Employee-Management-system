import React from 'react'

function CompletedTask({ data }) {
  return (
    <div className=' flex-shrink-0  h-full w-[300px] p-5 bg-blue-300 rounded-xl'>
      <div className='flex justify-between items-center text-white text-sm'>
        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.category}</h3>
        <h4 className='text-sm'>{data.taskDate}</h4>

      </div>
      <h2 className=' mt-5 text-2xl font-semibold text-white'>{data.taskTitle}</h2>
      <p className='text-sm text-white mt-2'>{data.taskDescription}</p>

      <div className=' mt-4'>
        <button className='w-full text-sm py-1 px-2 bg-green-400'>Completed</button>

      </div>
    </div>
  )
}

export default CompletedTask