"use client"
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react';
const ServiceSearch = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const patch = usePathname()
    // console.log(router)
    // console.log(searchParams)
    // console.log(patch)
    // console.log(params)

    const handleSubminFunc = (e) => {
        e.preventDefault();
        const search = e.target.search.value;
        console.log(search)
        const params = new URLSearchParams(searchParams)
        if (search) {
            params.set('searchTerm', search)
        }
        else {
            params.delete('searchTerm')
        }
        console.log(params)
        router.push(`${patch}?${params}`)
    }

    return (
        <form onSubmit={handleSubminFunc} className='my-5 mx-auto'>
            <label className="input">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </g>
                </svg>
                <input name='search' type="search" placeholder="Search" />
            </label>
        </form>
    );
};

export default ServiceSearch;