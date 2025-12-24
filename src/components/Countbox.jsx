import React from 'react';
import Container from './Container';
import VectorImg from '../assets/vector1.png'

const Countbox = ({ taskStatus, resolvedTasks }) => {
    return (
        <Container>
            <div className='grid lg:grid-cols-2 gap-10 my-10'>
                <div className='h-[250px] bg-gradient-to-br from-[#632EE3] to-[#9F62F2] relative rounded-lg'>
                    <img src={VectorImg} alt="" className='absolute inset-0' />
                    <div className='absolute inset-0 flex flex-col justify-center items-center gap-4 text-white'>
                        <h3 className='text-2xl'>In-Progress</h3>
                        <h1 className='text-6xl font-semibold'>{taskStatus.length}</h1>
                    </div>
                    <img src={VectorImg} alt="" className='absolute top-0 right-0 rotate-y-180' />
                </div>
                <div className='h-[250px] bg-gradient-to-r from-[#54CF68] to-[#00827A] relative rounded-lg'>
                    <img src={VectorImg} alt="" className='absolute inset-0' />
                    <div className='absolute inset-0 flex flex-col justify-center items-center gap-4 text-white'>
                        <h3 className='text-2xl'>Resolved</h3>
                        <h1 className='text-6xl font-semibold'>{resolvedTasks.length}</h1>
                    </div>
                    <img src={VectorImg} alt="" className='absolute top-0 right-0 rotate-y-180' />
                </div>
            </div>
        </Container>
    );
};

export default Countbox;