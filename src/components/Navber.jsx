import React from 'react';

const Navber = () => {
    return (
        <nav className='bg-[#F9F2EA] p-6'>
             <div className='flex items-center justify-between'>
                <div>
                    <p className='text-2xl'>Welcome Natasha</p>
                    <p className='mt-2 text-[#555555]'>Have a nice day to work</p>
                </div>

                <div>
                    <img src="https://i.ibb.co.com/z5QXvMS/2148859448.jpg" width={50} height={50} className='rounded-full' alt="" />
                </div>
             </div>
        </nav>
    );
};

export default Navber;