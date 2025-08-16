import { Button, Table } from 'antd';
import React, { useState } from 'react';
import { Link } from 'react-router';
import SubscriptionModal from '../../components/ui/SubscriptionModal';
const columns = [
    {
        title: 'Sl. no',
        dataIndex: 'slNo',
        key: 'slNo',
        width: 80,
    },
    {
        title: 'Subscription Name',
        dataIndex: 'subscriptionName',
        key: 'subscriptionName',
        width: 200,
    },
    {
        title: 'Subscription Fee',
        dataIndex: 'subscriptionFee',
        key: 'subscriptionFee',
        width: 150,
    },
    {
        title: 'Validity',
        dataIndex: 'validity',
        key: 'validity',
        width: 120,
    },
    {
        title: 'Action',
        key: 'action',
        width: 100,
        render: () => (
            <Button
                type="link"
                style={{ color: '#ff7a00', padding: 0 }}
            >
                Edit
            </Button>
        ),
    },
];

const data = [
    {
        key: '1',
        slNo: '01',
        subscriptionName: 'Free Trial',
        subscriptionFee: '$0.00',
        validity: '3 Days',
    },
    {
        key: '2',
        slNo: '02',
        subscriptionName: 'VIP',
        subscriptionFee: '$14.99',
        validity: 'Unlimited',
    },
    {
        key: '3',
        slNo: '03',
        subscriptionName: 'Standard',
        subscriptionFee: '$29.99',
        validity: 'Unlimited',
    },
];

const Subscription = () => {
    const [isOpen,setIsOpen] = useState(false)

    return (
        <div>
            <div className="flex items-center justify-between mb-5 mt-5">
                <p className="text-xl">All Subscription</p>
                <Button onClick={()=>setIsOpen(true)} style={{backgroundColor:'#C27F30',color:'white'}}>Create Subscription</Button>
            </div>
            <Table
                columns={columns}
                dataSource={data}
                pagination={false}
                size="middle"
                style={{
                    backgroundColor: 'white'
                }}
                rowClassName={() => 'subscription-row'}
            />
            <SubscriptionModal isOpen={isOpen} setIsOpen={setIsOpen}/>
        </div>
    );
};

export default Subscription;