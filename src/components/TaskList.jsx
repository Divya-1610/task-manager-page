import React from 'react'

function TaskList({tasks}) {
  return (
    <div className='m-4 bg-gray-100 rounded-2xl shadow-2xl'>
      <div className='text-2xl text-center'>
        <h3 className='bg-gray-800 p-3 rounded-t-2xl font-bold text-white'>Your Tasks</h3>
      </div>
        <div className='p-5 min-h-[100px]'>
          {tasks.length === 0 ? <p className='text-center text-gray-500'>No tasks yet</p> : 
            tasks.map((taskobj, index) => (
              <div key={index} className='p-2 border-b border-gray-200 last:border-0'>
                <h3 className='text-lg'><span className='text-blue-600 mr-2'>●</span> {taskobj.Task}</h3>
              </div>
            ))
          }
        </div>
    </div>
  )
}

export default TaskList
