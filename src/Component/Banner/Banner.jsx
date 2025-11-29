import React from 'react';
// import bannerImg from '../../assets/vector1.png'
import './banner.css'

const Banner = ({ taskStstus, reSolveTask }) => {
    return (
        <div className='my-5 max-w-[1220px] mx-auto'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
                <div className='bg_img rounded-[8px] bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] p-7 flex-1 text-center ' >
                    {/* <img src={bannerImg} alt="" /> */}

                    <h3 className='text-3xl text-white'>In-Progress</h3>
                    <h3 className='text-4xl text-white'>{taskStstus.length}</h3>
                </div>

                <div className='rounded-[8px] bg-[linear-gradient(90deg,rgba(84,207,104,1),rgba(0,130,122,1)_100%)] p-7 flex-1 text-center'>
                    <h3 className='text-3xl text-white'>Resolved</h3>
                    <h3 className='text-4xl text-white'>{reSolveTask.length}</h3>
                </div>
            </div>

        </div>
    );
};

export default Banner;