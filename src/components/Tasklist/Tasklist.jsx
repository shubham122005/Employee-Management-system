import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'

function Tasklist({ data }) {
  return (
    <div id="tasklist" className='w-full h-[55%] overflow-x-auto py-5 flex justify-start items-center gap-5 mt-10 flex-nowrap'>
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return <AcceptTask key={idx} data={elem} />
        }
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />
        }
        if (elem.completed) {
          return <CompletedTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
      })

      }
    </div>
  )
}

export default Tasklist