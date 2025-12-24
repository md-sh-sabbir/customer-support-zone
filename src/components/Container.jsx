import React from 'react';

const Container = ({ children }) => {
    return (
        <div className='w-[95%] 2xl:container mx-auto'>
            {children}
        </div>
    );
};

export default Container;