import React from 'react'
import Header from '../../others/Header'
import CreateTask from '../../others/CreateTask'
import Alltask from '../../others/Alltask'

function AdminDashboard(props) {
  return (
    <div className='h-full w-full p-7 text-white'>
     
      <Header changeuser={props.changeuser} data={props.data} />
      <CreateTask />
      <Alltask />
    </div>
  )
}

export default AdminDashboard 