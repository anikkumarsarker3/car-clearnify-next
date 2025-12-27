import Link from 'next/link';
import React from 'react';

const Logo = () => {
    return (
        <Link href={'/'}>
            <div className="flex items-center justify-center gap-4">
                <img src="/car_wash_logo.webp" alt="" className="w-12 rounded-2xl" />
                <h1 className="text-xl font-bold">Car Cleanify</h1>
            </div>
        </Link>
    );
};

export default Logo;