import React from 'react';

const Footer = () => {
    return (
        <div className='bg-black text-white flex flex-col md:flex-row justify-around items-center  py-28 text-center mt-10'>
            <div className='flex-1'>
                <h4>CS — Ticket System</h4>
                <p className='text-gray-400'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
            <div className='flex-1'>
                <h4>Company</h4>
                <p className='text-gray-400'>About Us</p>
                <p className='text-gray-400'>Our Mission</p>
                <p className='text-gray-400'>Contact Saled</p>
            </div>
            <div className='flex-1'>
                <h4>Services</h4>
                <p className='text-gray-400'>Products & Services</p>
                <p className='text-gray-400'>Customer Stories</p>
                <p className='text-gray-400'>Download Apps</p>
            </div>
            <div className='flex-1'>
                <h4>Information</h4>
                <p className='text-gray-400'>Privacy Policy</p>
                <p className='text-gray-400'>Terms & Conditions</p>
                <p className='text-gray-400'>Join Us</p>
            </div>
            <div className='flex-1'>
                <h4 className='text-2xl'>Social Links</h4>
                <p className='text-gray-400'>@CS — Ticket System</p>
                <p className='text-gray-400'>@CS — Ticket System</p>
                <p className='text-gray-400'>@CS — Ticket System</p>
                <p className='text-gray-400'>support@cst.com</p>
            </div>

        </div>
    );
};

export default Footer;