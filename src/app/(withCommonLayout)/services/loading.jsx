import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-3 gap-5 my-10 w-[1200px] mx-auto'>
            {
                [...Array(12)].map((_, i) => <div key={i} className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden animate-pulse">
                    {/* Image Skeleton */}
                    <div className="h-64 bg-gray-300" />

                    {/* Content Skeleton */}
                    <div className="p-8 space-y-4">
                        {/* Title */}
                        <div className="h-6 w-3/4 bg-gray-300 rounded" />

                        {/* Description */}
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-300 rounded" />
                            <div className="h-4 bg-gray-300 rounded w-5/6" />
                            <div className="h-4 bg-gray-300 rounded w-4/6" />
                        </div>

                        {/* Footer */}
                        <div className="pt-6 border-t border-gray-200 flex justify-between items-center gap-6">
                            <div className="space-y-2">
                                <div className="h-6 w-20 bg-gray-300 rounded" />
                                <div className="h-4 w-24 bg-gray-300 rounded" />
                            </div>

                            <div className="h-12 w-36 bg-gray-300 rounded-xl" />
                        </div>
                    </div>
                </div>)
            }
        </div>
    );
};

export default loading;