import Footer from '@/components/Shared/Footer';
import Navbar from '@/components/Shared/Navbar';
import React from 'react';

const CommonLayout = ({ children }) => {
    return (
        <div>
            <Navbar />
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
            <Footer />
        </div>
    );
};

export default CommonLayout;