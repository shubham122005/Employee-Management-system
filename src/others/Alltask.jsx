import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthProvider'


function Alltask() {
  const {employee, setEmployee} = useContext(AuthContext)
  return (
    <div className='bg-[#1C1C1C] p-5  mt-5 rounded'>
      <div className='py-2 px-4 bg-red-400 mb-2 flex justify-between rounded'>
        <h2 className='w-1/5 text-lg font-medium'>Employee Name</h2>
        <h3 className='w-1/5 text-lg font-medium'>New Task</h3>
        <h5 className='w-1/5 text-lg font-medium'>Active Task</h5>
        <h5 className='w-1/5 text-lg font-medium '>Completed</h5>
        <h5 className='w-1/5 text-lg font-medium'>Failed</h5>
      </div>


      <div >
        {employee?.map((elem, idx) => {
          return <div key={idx} className='py-2 px-4 border-2 border-emerald-400 mb-2 flex justify-between rounded'>
            <h2 className='w-1/5 text-lg font-medium'>{elem.firstName}</h2>
            <h3 className='w-1/5 text-lg font-medium text-blue-500'>{elem.taskNumbers.newTask}</h3>
            <h5 className='w-1/5 text-lg font-medium text-yellow-400'>{elem.taskNumbers.active}</h5>
            <h5 className='w-1/5 text-lg font-medium text-white'>{elem.taskNumbers.completed}</h5>
            <h5 className='w-1/5 text-lg font-medium text-red-500'>{elem.taskNumbers.failed}</h5>
          </div>
        })}

      </div>

    </div>
  )
}

export default Alltask