import React, { useState } from 'react';
import { Button, Pagination, Table, Tag } from "antd";
import { Link } from 'react-router';
import { useGetAllBookEventQuery } from '../../redux/features/bookEvent/bookEventApi';
import moment from 'moment';


const columns = [
    {
        title: "SL no.",
        dataIndex: "slNo",
        render: (text, record, index) => index + 1,
        key: "slNo",
    },
    {
        title: "User Name",
        dataIndex: "user name",
        render: (text, record) => (
            <div className='flex items-center gap-2'>
                <img className='w-8 h-8 object-cover rounded-full' src={record?.userId?.profile} alt="" />
                <span>{record?.userId?.name}</span>
            </div>
        ),
        key: "user name",   
    },
    {
        title: "Book event",
        dataIndex: "eventName",
         render: (text, record) => (
            <div className='flex items-center gap-2'>
                <img className='w-8 h-8 object-cover rounded-full' src={record?.eventId?.image} alt="" />
                <span>{record?.eventId?.name}</span>
            </div>
        ),
        key: "eventName",
    },
    {
        title: "Member",
        dataIndex: "member",
       render: (text, record) => (
            <span>{record?.userId?.subscriptionPlan}</span>
        ),
        key: "member",
    },
    {
        title: "Event Date",
        dataIndex: "eventDate",
       render: (text, record) => (
            <span>{moment(record?.eventId?.date).format("MMM Do YYYY")}</span>
        ),
        key: "eventDate",
    },
    {
        title: "Location",
        dataIndex: "location",
        render: (text, record) => (
            <span>{record?.eventId?.location}</span>
        ),
        key: "location",
        ellipsis: true,
    },
     {
        title: "Status",
        render: (text, record) => {
            return (
                <div className=''>
                   {
                    record?.status === 'booked' ? <Tag color='green' >Booked</Tag> : <Tag color='red'>cancelled</Tag>
                   }
                </div>
            )
        },
    },
    // {
    //     title: "Action",
    //     render: (text, record) => {
    //         return (
    //             <div className=''>

    //                 {
    //                     record?.status === 'booked' ? <X className='text-red-600 cursor-pointer border border-red-600 bg-red-50 rounded-full p-1' size={30} /> : <Button className='bg-green-600 text-white rounded-full p-1'><CgAdd size={20} />Re-Book</Button> 
    //                 }
    //             </div>
    //         )
    //     },
    // },
];

 



const BookEvent = () => {
    const [current, setCurrent] = useState(3);
    const {data} = useGetAllBookEventQuery()
    console.log(data?.data);
    const onChange = page => {
        console.log(page);
        setCurrent(page);
    };
    return (
        <div className=" mt-8">
            <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">Booked event</p>
                <Button style={{ backgroundColor: '#C27F30', color: 'white' }}><Link to='/create-event'>Create Event</Link></Button>
            </div>
            <Table
                style={{ marginTop: '16px' }}
                columns={columns}
                
                dataSource={data?.data}
                pagination={false}
                tableLayout="auto"
            />

            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={50} />
            </div>
        </div>
    );
};

export default BookEvent;