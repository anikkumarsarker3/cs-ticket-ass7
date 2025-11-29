import React from 'react';
import plus from '../../assets/Vector.png'

const Navbar = () => {
    return (
        <div className='max-w-[1220px] mx-auto'>
            <div className="navbar bg-base-100">
                <div className="flex-1">
                    <a className="font-semibold text-xl">CS — Ticket System</a>
                </div>
                <div className="flex-none">
                    <ul className="menu menu-horizontal px-1">
                        <li className='hidden md:block'><a>Home</a></li>
                        <li className='hidden md:block'><a>FAQ</a></li>
                        <li className='hidden md:block'><a>Changelog</a></li>
                        <li className='hidden md:block'><a>Blog</a></li>
                        <li className='hidden md:block'><a>Download</a></li>
                        <li className='hidden md:block'><a>Contact</a></li>
                        <li className=' text-white rounded-[4px] bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]'><a><img src={plus} alt="" />New Ticket</a></li>

                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;