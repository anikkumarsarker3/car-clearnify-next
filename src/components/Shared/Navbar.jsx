"use client"
import React, { use } from 'react';
import Logo from './Logo';
import NavLink from './NavLink';
import Link from 'next/link';
import { UserContext } from '@/context/user.context';

const Navbar = () => {
    const { user } = use(UserContext)
    const links = <>
        <NavLink href={`/`}>Home</NavLink>
        <NavLink href={`/services`}>Services</NavLink>
        <NavLink href={`/reviews`}>Reviews</NavLink>
        <NavLink href={`/aboutUs`}>About Us</NavLink>

    </>
    return (
        <div className='bg-base-100  border-b border-base-content/20'>
            <div className="navbar max-w-7xl mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Logo />
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    {
                        user ?
                            <Link href={`/dashboard`} className='btn bg-sky-400'>Dashboard</Link> :
                            <Link href={`/login`} className='btn bg-sky-400'>Login</Link>
                    }
                    {/* <a className="btn">Button</a> */}
                </div>
            </div>
        </div>
    );
};

export default Navbar;