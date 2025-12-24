import { toast } from 'react-toastify';
import React from 'react';

const TaskStatus = ({ task, resolvedTasks, setResolvedTasks, taskStatus, setTaskStatus, handleCompletedCards }) => {
    // console.log(task);

    const handleTasks = (finishedTask) => {

        // // console.log(resolvedTasks);

        setResolvedTasks([...resolvedTasks, finishedTask])

        const filterTask = taskStatus.filter(task => task.id !== finishedTask.id)
        setTaskStatus(filterTask)

        handleCompletedCards(task) 
        toast.success('Completed!')
    }



    return (
        <div>
            <div className='bg-white p-5 space-y-4 rounded-md cursor-pointer mb-5'>
                <h1 className='text-lg font-medium text-[#001931]'>{task.title}</h1>
                <button onClick={() => handleTasks(task)} className="btn bg-[#02A53B] text-white text-base font-semibold w-full">Complete</button>
            </div>
        </div>
    );
};

export default TaskStatus;