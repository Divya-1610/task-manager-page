import React, { useState } from 'react'
import Navbar from './components/Navbar'
import TaskManager from './components/TaskManager'

function App() {
  const [tasks, settask] = useState([])

  const addtask = (task) => {
    settask([...tasks, task])
  }

  return (
    <div className='min-h-screen bg-white flex flex-col items-center'>
      <Navbar />
      <div className='w-full'>
        <TaskManager addtask={addtask} tasks={tasks} />
      </div>
    </div>
  )
}

export default App
