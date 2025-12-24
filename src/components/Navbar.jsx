import React from 'react';
import Container from './Container';

const Navbar = () => {
    return (
        <div className="navbar bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <Container>
                <div className='navbar'>
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><a>Home</a></li>
                                <li><a>FAQ</a></li>
                                <li><a>Changelog</a></li>
                                <li><a>Blog</a></li>
                                <li><a>Download</a></li>
                                <li><a>Contact</a></li>
                            </ul>
                        </div>
                        <a className="lg:text-2xl text-[#130B2D] font-bold cursor-pointer">CS — Ticket System</a>
                    </div>
                    <div className="navbar-end">
                        <div className='hidden lg:flex'>
                            <ul className="menu menu-horizontal px-1 mr-2">
                                <li className='text-base text-[#000000e6]'><a>Home</a></li>
                                <li className='text-base text-[#000000e6]'><a>FAQ</a></li>
                                <li className='text-base text-[#000000e6]'><a>Changelog</a></li>
                                <li className='text-base text-[#000000e6]'><a>Blog</a></li>
                                <li className='text-base text-[#000000e6]'><a>Download</a></li>
                                <li className='text-base text-[#000000e6]'><a>Contact</a></li>
                            </ul>
                        </div>
                        <a className="btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white font-normal px-4 py-3">+ New Ticket</a>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Navbar;