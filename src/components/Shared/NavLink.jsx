"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({ href, children }) => {
    const pathname = usePathname();
    const isActive =
        pathname === href || pathname.startsWith(`${href}/`);
    return (
        <Link href={href} className={`m-1 p-2 ${isActive ? 'bg-sky-400 rounded-lg ' : ''}`}>{children}</Link>
    );
};

export default NavLink;