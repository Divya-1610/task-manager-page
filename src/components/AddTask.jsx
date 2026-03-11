import React from 'react'
import {useForm} from 'react-hook-form'

function AddTask({addtask}) {
    const {register, handleSubmit, reset} = useForm();
    
    const submitform = (task) => {
        if(task.Task) {
            addtask(task);
            reset();
        }
    }

  return (
    <div className='p-4'>
        <form onSubmit={handleSubmit(submitform)} className='bg-gray-200 flex flex-col  border-gray-400 rounded-lg'>
            <h2 className='bg-blue-400 text-2xl text-center py-2 font-bold'>Add New Task</h2>
            <div className='p-5 flex flex-col gap-4'>
                <input 
                    type="text" 
                    placeholder='Enter task name...' 
                    {...register('Task')} 
                    className='bg-white p-3 rounded border border-gray-300'
                />
                <button type='submit' className='bg-blue-500 text-white rounded-xl p-3 font-bold hover:bg-blue-600'> 
                    Add Task 
                </button>
            </div>
        </form>
    </div>
  )
}

export default AddTask
