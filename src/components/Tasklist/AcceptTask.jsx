import React from 'react'

function AcceptTask({ data }) {
  console.log(data)
  return (
    <div className=' flex-shrink-0  h-full w-[300px] p-5 bg-red-300 rounded-xl'>
      <div className='flex justify-between items-center text-white text-sm'>
        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.category}</h3>
        <h4 className='text-sm'>{data.taskDate}</h4>

      </div>
      <h2 className=' mt-5 text-2xl font-semibold text-white'>{data.taskTitle}</h2>
      <p className='text-sm text-white mt-2'>{data.taskDescription}</p>
      <div className='flex justify-between mt-4'>
        <button className='bg-green-500 py1 px-2 text-sm'>Mark as Completed</button>
        <button className='bg-red-500 py1 px-2 text-sm'>Mark as Failed</button>
      </div>
    </div>

  )
}

export default AcceptTask