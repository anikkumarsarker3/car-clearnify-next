import ServicesCard from '@/app/(withCommonLayout)/services/_component/ServicesCard';
import React from 'react';
import ServiceSearch from './_component/ServiceSearch';

const getAllServices = async (result) => {

    const serachUrl = new URLSearchParams(result).toString();
    console.log(serachUrl)

    const services = await fetch(`https://car-washing-system-cleanify-server.vercel.app/api/v1/services?${serachUrl}`);
    await new Promise(resolve => setTimeout(() => {
        resolve();
    }, 3000))
    const res = await services.json()
    return res.data
}

const Services = async ({ searchParams }) => {
    const result = await searchParams;
    const services = await getAllServices(result)
    return (
        <div className='my-10 w-[1200px] mx-auto'>
            <h1 className='text-4xl font-bold'>Service Page</h1>
            <ServiceSearch />
            <div className='grid grid-cols-3 gap-5 mt-7 '>
                {
                    services.map(service => <ServicesCard key={service._id} service={service}></ServicesCard>)
                }
            </div>
        </div>
    );
};

export default Services;