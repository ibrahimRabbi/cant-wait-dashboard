import React, { useState } from "react";
import { Button, Pagination, Table } from "antd";
import { LuTrash2 } from "react-icons/lu";
import { CiEdit } from "react-icons/ci";
import { Link } from "react-router";

const columns = [
    {
        title: "SL no.",
        dataIndex: "slNo",
        key: "slNo",
    },
    {
        title: "Event Name",
        dataIndex: "eventName",
        key: "eventName",
    },
    {
        title: "Create Date",
        dataIndex: "createDate",
        key: "createDate",
    },
    {
        title: "Member",
        dataIndex: "member",
        key: "member",
    },
    {
        title: "Event Date",
        dataIndex: "eventDate",
        key: "eventDate",
    },
    {
        title: "Event Entry Fee",
        dataIndex: "eventEntryFee",
        key: "eventEntryFee",
    },
    {
        title: "Location",
        dataIndex: "location",
        key: "location",
        ellipsis: true,
    },
    {
        title: "Action",
        render: () => {
            return (
                <div className='flex items-center gap-4'>
                    <button><LuTrash2 className='size-5 text-red-500 cursor-pointer' /></button>
                    <button><CiEdit className='size-5 cursor-pointer' /></button>
                </div>
            )
        },
    },
];

const data = [
    {
        key: "1",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$14.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "2",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$29.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "3",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "VIP",
        eventDate: "12/04/1999",
        eventEntryFee: "$49.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "4",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$14.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "5",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$14.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "6",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "VIP",
        eventDate: "12/04/1999",
        eventEntryFee: "$49.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "7",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$29.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "8",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "VIP",
        eventDate: "12/04/1999",
        eventEntryFee: "$49.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "9",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$14.99",
        location: "Downtown Wine Bar...",
    },
    {
        key: "10",
        slNo: "#1233",
        eventName: "Wine Tasting Evening",
        createDate: "12/04/24",
        member: "Standard",
        eventDate: "12/04/1999",
        eventEntryFee: "$14.99",
        location: "Downtown Wine Bar...",
    },
];

const EventTable = () => {

    const [current, setCurrent] = useState(3);
    const onChange = page => {
        console.log(page);
        setCurrent(page);
    };

    return (
        <div className=" mt-8">
            <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">All Event</p>
                <Button style={{ backgroundColor: '#C27F30', color: 'white' }}><Link to='/create-event'>Create Event</Link></Button>
            </div>
            <Table
                style={{ marginTop: '16px' }}
                columns={columns}
                dataSource={data}
                pagination={false}
                tableLayout="auto"
            />

            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={50} />
            </div>
        </div>
    );
};

export default EventTable;
