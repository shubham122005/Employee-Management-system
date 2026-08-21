import React from 'react'
import Header from '../../others/Header'
import TaskListnumber from '../../others/TaskListnumber'
import Tasklist from '../Tasklist/Tasklist'

function EmployeeDashboard(props) {

  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
      <Header changeuser={props.changeuser} data={props.data} />
      <TaskListnumber data={props.data} />
      <Tasklist data={props.data} />
    </div>
  )
}

export default EmployeeDashboard