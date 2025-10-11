import React from 'react';
import { useGetUserQuery } from '../redux/features/auth/authApi';

const Navber = () => {
    const { data, isLoading } = useGetUserQuery()


    if (isLoading) {
        return <div>Loading...</div>
    }

    return (
        <nav className='bg-[#F9F2EA] p-6'>
            <div className='flex items-center justify-between'>
                <div>
                    <p className='text-2xl'>Welcome {data?.user?.name}</p>
                    <p className='mt-2 text-[#555555]'>Have a nice day to work</p>
                </div>

                <div>
                    <img src={data?.user?.profile} width={50} height={50} className='rounded-full w-12 h-12 object-cover' alt="" />
                </div>
            </div>
        </nav>
    );
};

export default Navber;