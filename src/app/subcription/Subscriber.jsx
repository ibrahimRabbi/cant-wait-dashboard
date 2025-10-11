import { Button, Pagination, Table } from "antd";
import { Link } from "react-router";
import { useState } from 'react';
import SubscriptionModal from '../../components/ui/SubscriptionModal';
import { useGetSubscriberUserQuery } from '../../redux/features/user/userApi';
import moment from "moment";

// Sample data array for your Ant Design table



const Subscriber = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const limitValue = 5

    const { data } = useGetSubscriberUserQuery({ limit: limitValue, page: currentPage })


    const columns = [
        {
            title: 'SL. No',
            render: (_, record, index) => (
                <div className='flex items-center gap-2'>
                    <p className='text-[14px] font-medium'>{index + 1}</p>
                </div>
            ),
        },
        {
            title: 'Name',
            dataIndex: 'name',
            render: (text, record) => (
                <div className='flex items-center gap-2'>
                    <img
                        className='rounded-full w-12 h-12 object-cover ring-1'
                        src={record.profile}
                        alt={record.name}
                    />
                    <p className='text-[14px] font-medium'>{record.name}</p>
                </div>
            ),
        },
        {
            title: 'Country',
            dataIndex: 'country',
            render: (text, record) => <p>{record?.state} ,{text}</p>,
        },
        {
            title: 'Date of Birth',
            dataIndex: 'DOB',
            render: text => <p>{moment(text).format("MMM Do YYYY")}</p>,
        },
        {
            title: 'Joining Date',
            dataIndex: 'createdAt',
            render: text => <p>{moment(text).format("MMM Do YY")}</p>,
        },
        {
            title: 'Gender',
            dataIndex: 'gender',
            render: text => <p>{text}</p>,
        },
        {
            title: 'Subscription',
            dataIndex: 'subscriptionPlan',
            render: text => <p>{text}</p>,
        },
        {
            title: 'Validity',
            dataIndex: 'subscriptionExpiresAt',
            render: text => <p>{moment(text).format('MMM Do YYYY')}</p>,
        }
    ];
    const onchangeEvent = (page) => {
        setCurrentPage(page);
    };



    return (
        <div>
            <div className="flex items-center justify-between mb-5 mt-5">
                <p className="text-xl">All Subscriber</p>

            </div>
            <Table pagination={false} tableLayout="auto" columns={columns} childrenColumnName="antdChildren" dataSource={data?.user} />

            <div className='flex justify-center mt-14'>
                <Pagination

                    pageSize={limitValue}
                    current={currentPage}
                    onChange={onchangeEvent}
                    
                    total={data?.meta?.totalData} />
            </div>
        </div>
    );
};

export default Subscriber;
