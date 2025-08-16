import React, { useState } from 'react';
import TableComponent from '../../components/TableComponent';
import { Pagination } from 'antd';

const PandingUser = () => {
    const [current,setCurrent] = useState(1)
    return (
       <div className='mt-12'>
                <TableComponent/>
                <div className='mt-12 flex justify-center items-center'>
                    <Pagination current={current} onChange={page => setCurrent(page)} total={50} />
                </div>
            </div>
    );
};

export default PandingUser;