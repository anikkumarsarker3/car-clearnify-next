import DashboardSidebar from '@/components/Shared/DashboardSidebar';
import React from 'react';

const layout = ({ children }) => {
    return (
        <div className='flex '>
            <DashboardSidebar />
            <div>

                {children}
            </div>
        </div>
    );
};

export default layout;