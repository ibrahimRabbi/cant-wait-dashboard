import { Button, Table } from 'antd';
import React from 'react';
import { BsTelephone, BsThreeDots } from 'react-icons/bs';
import { TfiEmail } from 'react-icons/tfi';
import { Link } from 'react-router';

const data = [
    {
        key: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 555-123-4567',
        createdAt: '2025-01-15',
        role: 'Premium'
    },
    {
        key: '2',
        name: 'Sarah Smith',
        email: 'sarah.smith@example.com',
        phone: '+44 7700 900123',
        createdAt: '2025-02-01',
        role: 'Free'
    },
    {
        key: '3',
        name: 'Michael Johnson',
        email: 'michael.johnson@example.com',
        phone: '+61 400 123 456',
        createdAt: '2025-03-20',
        role: 'Premium'
    },
    {
        key: '4',
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        phone: '+49 151 2345678',
        createdAt: '2025-04-05',
        role: 'Free'
    },
    {
        key: '5',
        name: 'David Wilson',
        email: 'david.wilson@example.com',
        phone: '+33 6 12 34 56 78',
        createdAt: '2025-05-10',
        role: 'Premium'
    }
];


const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        render: (text , record) => {
            return (
                <div className='flex items-center gap-2'>
                    <img width={40} height={40} className='rounded-full ring-1' src="https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png" alt="" />
                    <p className='text-[14px] font-medium'>{record.name}</p>
                </div>
            )
        },
    },
    {
        title: 'Email',
        dataIndex: 'email',
        render: (text) => <div className='flex items-center gap-2'><TfiEmail className='size-4' /><p>{text}</p></div>,
    },
    {
        title: 'Phone',
        dataIndex: 'phone',
        render: (text) => <div className='flex items-center gap-2'><BsTelephone className='size-4'/> <p>{text}</p></div>,
    },
    {
        title: 'Joining Date',
        dataIndex: 'createdAt',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Subscription',
        dataIndex: 'role',
        render: (text) => <p>{text}</p>,
    },
    {
        title: 'Action',
        render: () =>{
            return <Button><Link to='/user-managment/45983934384394834'>View Details</Link></Button>
        }
    },
]





const  TableComponent = () => {
    return (
        <Table
                pagination={false}
                tableLayout='auto'
                columns={columns}
                dataSource={data}
            />
    );
};

export default TableComponent;