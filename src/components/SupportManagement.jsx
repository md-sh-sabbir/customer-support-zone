import React, { use, useState } from 'react';
import Countbox from './Countbox';
import Container from './Container';
import Card from './Card';
import TaskStatus from './TaskStatus';
import ResolveTasks from './ResolveTasks';

const SupportManagement = ({ fetchPromise }) => {

    const initialData = use(fetchPromise)
    const [tickets, setTickets] = useState(initialData)
    const [taskStatus, setTaskStatus] = useState([])
    const [resolvedTasks, setResolvedTasks] = useState([])


    // console.log(taskStatus);
    // console.log(resolvedTasks);
    

    // console.log(initialData);

    const handleCompletedCards = (completedTask) => {
        const filteredTickets = tickets.filter(ticket => ticket.id !== completedTask.id)
        setTickets(filteredTickets);
    }


    return (
        <div>
            <Countbox taskStatus={taskStatus} resolvedTasks={resolvedTasks}></Countbox>

            <Container>
                <div className='grid lg:grid-cols-12 gap-8'>
                    <div className='col-span-full lg:col-span-9 order-2 lg:order-1'>
                        <h1 className='text-2xl text-[#34485A] font-semibold mb-5'>Customer Tickets</h1>
                        <div className='grid lg:grid-cols-2 gap-5'>
                            {
                                tickets.map(issue => <Card key={issue.id} issue={issue} taskStatus={taskStatus} setTaskStatus={setTaskStatus}></Card>)
                            }
                        </div>
                    </div>
                    <div className='col-span-full lg:col-span-3 order-1 lg:order-2'>
                        <h1 className='text-2xl text-[#34485A] font-semibold mb-5'>Task Status</h1>
                        {
                            taskStatus.length === 0 ? (
                                <h3 className="mb-9 text-[#627382] text-shadow-2xs">
                                    Select a ticket to add to Task Status
                                </h3>) : (<div>
                                    {
                                        taskStatus.map((task) => <TaskStatus key={task.id} task={task} resolvedTasks={resolvedTasks} setResolvedTasks={setResolvedTasks} taskStatus={taskStatus} setTaskStatus={setTaskStatus} handleCompletedCards={handleCompletedCards}></TaskStatus>)
                                    }
                                </div>)
                        }

                        <h1 className='text-2xl text-[#34485A] font-semibold mb-5'>Resolved Task</h1>
                        {
                            resolvedTasks.length === 0 ? (
                                <h3 className="mb-9 text-[#627382] text-shadow-2xs">
                                    No resolved tasks yet.
                                </h3>) : (<div>
                                    {
                                        resolvedTasks.map((task) => <ResolveTasks key={task.id} task={task} resolvedTasks={resolvedTasks} setResolvedTasks={setResolvedTasks}></ResolveTasks>)
                                    }
                                </div>)
                        }
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default SupportManagement;