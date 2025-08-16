import {Pagination} from 'antd';
import TableComponent from '../../components/TableComponent';
import { useState } from 'react';


const RecentUser = () => {

    const [current, setCurrent] = useState(3);

    return (
        <div className='mt-12'>
            <p className='text-2xl mt-9 mb-6'>Recent Users</p>
            <TableComponent/>
            <div className='mt-12 flex justify-center items-center'>
                <Pagination current={current} onChange={page => setCurrent(page)} total={50} />
            </div>
        </div>
    );
};

export default RecentUser;