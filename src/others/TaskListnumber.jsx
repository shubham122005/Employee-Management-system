import React from 'react'

function TaskListnumber({ data }) {
    return (
        <div className=' flex justify-between gap-5 screen mt-10'>
            <div className=' bg-purple-400 w-[45%] text-white rounded-xl py-6 px-9'>
                <h2 className='text-3xl font-semibold'>{data.taskNumbers.active}</h2>
                <h3 className=' text-xl font-medium'>Active Task</h3>
            </div>
            <div className=' bg-blue-400 w-[45%] text-white rounded-xl py-6 px-9'>
                <h2 className='text-3xl font-semibold'>{data.taskNumbers.newTask}</h2>
                <h3 className=' text-xl font-medium'>New Task</h3>
            </div>
            <div className=' bg-green-400 w-[45%] text-white rounded-xl py-6 px-9'>
                <h2 className='text-3xl font-semibold'>{data.taskNumbers.completed}</h2>
                <h3 className=' text-xl font-medium'>Completed Task</h3>
            </div>
            <div className=' bg-yellow-400 w-[45%] text-white rounded-xl py-6 px-9'>
                <h2 className='text-3xl font-semibold'>{data.taskNumbers.total}</h2>
                <h3 className=' text-xl font-medium'>Total Task</h3>
            </div>
            <div className=' bg-red-400 w-[45%] text-white rounded-xl py-6 px-9'>
                <h2 className='text-3xl font-semibold'>{data.taskNumbers.failed}</h2>
                <h3 className=' text-xl font-medium'>Failed Task</h3>
            </div>


        </div>
    )
}

export default TaskListnumber