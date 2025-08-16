import { Input, Select } from 'antd';
import React from 'react';
import { BsFilter } from 'react-icons/bs';
import { TbSearch } from 'react-icons/tb';



const FilterIng = () => {
    return (
        <div className='grid grid-cols-4 gap-10 bg-[#F9F2EA] p-8 mt-8'>
            <Input prefix={<TbSearch />} placeholder="search here..." />
            <Select
                placeholder="Outlined"
                style={{ width: '100%', height:'40px' }}
                options={[
                    { value: 'jack', label: 'Jack' },
                    { value: 'lucy', label: 'Lucy' },
                    { value: 'Yiminghe', label: 'yiminghe' },
                ]}
            />

            <Select
                placeholder="Outlined"
                style={{width: '100%',height:'40px' }}
                options={[
                    { value: 'jack', label: 'Jack' },
                    { value: 'lucy', label: 'Lucy' },
                    { value: 'Yiminghe', label: 'yiminghe' },
                ]}
            />

            <div className='flex items-center gap-3 border border-gray-500 rounded-2xl py-1.5 px-4 w-[60%] text-gray-500 font-medium'>
                <BsFilter className='text-2xl' />
                <p>Advance Filter</p>
            </div>
        </div>
    );
};

export default FilterIng;