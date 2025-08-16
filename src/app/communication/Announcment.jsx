import { Button, Pagination, Table } from 'antd';
import React, { useState } from 'react';
import { Link } from 'react-router';
import FilterIng from '../userManagment/FilterIng';

const columns = [
    {
        title: "Or no.",
        dataIndex: "orNo",
        key: "orNo",
    },
    {
        title: "Announcement",
        dataIndex: "announcement",
        key: "announcement",
        render: (text, record) => (
            <div className="flex items-center gap-2">
                <img src={record.image} alt={text} className="w-8 h-8 rounded" />
                <span>{text}</span>
            </div>
        ),
    },
    {
        title: "Member",
        dataIndex: "member",
        key: "member",
    },
    {
        title: "Announcement Time",
        dataIndex: "time",
        key: "time",
    },
    {
        title: "Massage",
        dataIndex: "message",
        key: "message",
        ellipsis: true, // Adds "..." for long text
    },
];

const data = [
    {
        key: "1",
        orNo: "#1233",
        announcement: "Wine Tasting Evening",
        image: "/wine.jpg", // replace with actual image path
        member: "Standard",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, I like to let you know that Wine Tasting Evening will be this...",
    },
    {
        key: "2",
        orNo: "#1233",
        announcement: "White Lili Flower",
        image: "/flower.jpg",
        member: "All",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, checkout new gift item White Lili Flower has been added in shop...",
    },
    {
        key: "3",
        orNo: "#1233",
        announcement: "Wine Tasting Evening",
        image: "/wine.jpg",
        member: "VIP",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, I like to let you know that Wine Tasting Evening will be this...",
    },
    {
        key: "4",
        orNo: "#1233",
        announcement: "Leather Bag",
        image: "/bag.jpg",
        member: "All",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, checkout new gift item Leather Bag has been added in shop...",
    },
    {
        key: "5",
        orNo: "#1233",
        announcement: "Wine Tasting Evening",
        image: "/wine.jpg",
        member: "Standard",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, I like to let you know that Wine Tasting Evening will be this...",
    },
    {
        key: "6",
        orNo: "#1233",
        announcement: "Leather Bag",
        image: "/bag.jpg",
        member: "All",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, checkout new gift item Leather Bag has been added in shop...",
    },
    {
        key: "7",
        orNo: "#1233",
        announcement: "Wine Tasting Evening",
        image: "/wine.jpg",
        member: "Standard",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, I like to let you know that Wine Tasting Evening will be this...",
    },
    {
        key: "8",
        orNo: "#1233",
        announcement: "White Lili Flower",
        image: "/flower.jpg",
        member: "All",
        time: "25-June-2025, 3:00 PM",
        message:
            "Hello guys, checkout new gift item White Lili Flower has been added in shop...",
    },
];



const Announcment = () => {
    const [current, setCurrent] = useState(3);
    const onChange = page => {
        console.log(page);
        setCurrent(page);
    };
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="m-0 text-lg font-semibold text-gray-800">All AnnounceMent</h2>
                <Button type="primary" style={{ backgroundColor: '#C27F30' }}><Link to='/create-announcement'>Create Announcement</Link></Button>
            </div>
            <FilterIng />
            <Table
                style={{ marginTop: '30px' }}
                columns={columns}
                dataSource={data}
                pagination={false}
            />
            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={50} />
            </div>
        </div>
    );
};

export default Announcment;