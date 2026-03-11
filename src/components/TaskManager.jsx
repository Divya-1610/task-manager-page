import React from 'react'
import AddTask from './AddTask'
import TaskList from './TaskList'

function TaskManager({addtask, tasks}) {
  return (
    <div className='flex w-full'>
        <div className='w-[30%]'>
            <AddTask addtask={addtask} />
        </div>
        <div className='w-[50%]'>
            <TaskList tasks={tasks}/>
        </div>
    </div>
  )
}

export default TaskManager
