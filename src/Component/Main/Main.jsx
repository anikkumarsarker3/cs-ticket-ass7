import React, { use, useState } from 'react';
import { toast } from 'react-toastify';

const Main = ({ promise, setTaskStatus, taskStstus, reSolveTask, setreSolveTask }) => {
    const services = use(promise);

    const [hiddenIds, setHiddenIds] = useState([]);

    const resolve = (task) => {
        const filterStatus = taskStstus.filter(t => t.id !== task.id);
        setTaskStatus(filterStatus);
        setreSolveTask([...reSolveTask, task]);
        toast("Task Completed!");
    };

    const handleTaskClick = (service) => {
        setTaskStatus([...taskStstus, service]);
        setHiddenIds([...hiddenIds, service.id]);
    };

    return (
        <div className='max-w-11/12 mx-auto bg-gray-100'>
            <div className='grid grid-cols-1 md:grid-cols-11 gap-4'>
                <div className='col-span-8 p-3'>
                    <h1 className='text-2xl font-bold mb-3'>Customer Tickets</h1>
                    <div className='grid grid-cols-1  md:grid-cols-2 gap-3'>
                        {services.map(service => (
                            <div
                                onClick={() => handleTaskClick(service)}
                                hidden={hiddenIds.includes(service.id)}
                                className='bg-white p-3 rounded-lg'
                            >
                                <div className='flex justify-between'>
                                    <p className='font-bold'>{service.title}</p>
                                    <p className={`rounded-4xl p-1 flex items-center gap-1 ${service.status === 'In-Progress' ? "bg-yellow-200" : "bg-green-200"
                                        }`}>
                                        <div className='bg-green-500 rounded-full w-3 h-3'></div>
                                        {service.status}
                                    </p>
                                </div>
                                <div className='mt-2'>
                                    <p>{service.description}</p>
                                </div>
                                <div className='flex justify-between items-center mt-2 text-sm'>
                                    <p>#{service.id}</p>
                                    <p className={`${service.priority === 'High' ? "text-red-400" :
                                        service.priority === 'Medium' ? "text-yellow-500" : "text-green-500"
                                        }`}>{service.priority}</p>
                                    <p>{service.customer}</p>
                                    <p>{service.createdAt}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Task Status & Resolved Task */}
                <div className='col-span-3 p-3'>
                    <div>
                        <h1 className='text-2xl font-bold mb-3'>Task Status</h1>
                        {taskStstus.length === 0 ? (
                            <p>Select a ticket to add to Task Status</p>
                        ) : (
                            <div>
                                {taskStstus.map(task => (
                                    <div className='mb-2 bg-white p-3 rounded-lg'>
                                        <p className='w-full font-medium'>{task.title}</p>
                                        <button
                                            onClick={() => resolve(task)}
                                            className='bg-green-400 text-white w-full py-1 rounded mt-2'
                                        >
                                            Complete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className='mt-6'>
                        <h1 className='text-2xl font-bold mb-3'>Resolved Task</h1>
                        {reSolveTask.length === 0 ? (
                            <p>No resolved tasks yet.</p>
                        ) : (
                            <div>
                                {reSolveTask.map(task => (
                                    <div className='m-3 bg-white rounded-3xl p-3'>
                                        <p className='w-full text-lg font-semibold'>{task.title}</p>
                                        <p>{task.description}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Main;
