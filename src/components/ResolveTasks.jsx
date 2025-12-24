import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

const ResolveTasks = ({task}) => {

    // console.log(task);

    return (
        <div className='bg-white p-3 rounded-lg mb-5'>
            <div className='bg-[#EDFDF3] border-1 border-green-400 p-5 space-y-2 rounded-md cursor-pointer'>
                <h1 className='text-md font-semibold text-[#001931]'>{task.title}</h1>
                <div>
                    <span className='text-[#02A53B]'><FontAwesomeIcon icon={faCheck}/> Completed</span>
                </div>
            </div>
        </div>
    );
};

export default ResolveTasks;