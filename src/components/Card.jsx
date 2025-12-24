import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle } from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import { faCalendar } from '@fortawesome/free-regular-svg-icons';
import { toast } from 'react-toastify';


const Card = ({ issue, taskStatus, setTaskStatus }) => {
    // console.log(issue);

    const handleClickedIssues = (taskIssues) => {
        const currentTask = taskStatus.find(task => task.id === taskIssues.id)
        

        if(currentTask){
            toast.warn('This issue is already in progress!')
            return
        }
        setTaskStatus([...taskStatus, taskIssues])
        toast.success('In Progress!')

        if(taskIssues.status == "Open"){
            taskIssues.status = "In-Progress"
        }
    }


    return (
        <div onClick={() => handleClickedIssues(issue)} className='bg-white p-5 space-y-4 rounded-sm cursor-pointer'>
            <div className='flex justify-between items-center'>
                <h2 className='text-lg font-medium text-[#001931]'>{issue.title}</h2>
                <button className={`btn rounded-4xl ${issue.status == 'Open' ? 'bg-[#B9F8CF] text-[#0B5E06]' : 'bg-[#F8F3B9] text-[#9C7700]' }`}>
                    <FontAwesomeIcon icon={faCircle} /> {issue.status}
                </button>
            </div>
            <div className='text-[#627382]'>
                <p>{issue.description}</p>
            </div>
            <div className='flex justify-between items-center'>
                <div className='flex gap-3 xl:gap-5 text-sm xl:text-base'>
                    <h3 className='text-[#627382] font-medium'>#{issue.id}</h3>
                    <h3 className={`font-medium text-justify 
                        ${issue.priority == 'HIGH PRIORITY' ? 'text-[#F83044]' : issue.priority == 'MEDIUM PRIORITY' ? 'text-[#FEBB0C]' : 'text-[#02A53B]'}`}
                    >{issue.priority}</h3>
                </div>
                <div className='flex gap-3 xl:gap-5 text-[#627382] text-sm xl:text-base'>
                    <h3>{issue.customer}</h3>
                    <h3><FontAwesomeIcon icon={faCalendar} /> {issue.createdAt}</h3>
                </div>
            </div>
        </div>
    );
};

export default Card;