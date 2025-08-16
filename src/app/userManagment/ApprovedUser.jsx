import React, { useState } from 'react';
import FilterIng from './FilterIng';
import TableComponent from '../../components/TableComponent';
import { Pagination } from 'antd';

const ApprovedUser = () => {

    const [current,setCurrent] = useState(1)
    return (
        <div>
            <FilterIng />
            <div className='mt-12'>
                <TableComponent/>
                <div className='mt-12 flex justify-center items-center'>
                    <Pagination current={current} onChange={page => setCurrent(page)} total={50} />
                </div>
            </div>
        </div>
    );
};

export default ApprovedUser;