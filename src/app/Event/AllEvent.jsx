 
import { useDeleteEventMutation, useGetAllEventQuery } from '../../redux/features/bookEvent/bookEventApi';
import moment from 'moment';
import { Button, Pagination, Table, Tag } from "antd";
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import { LuTrash2 } from 'react-icons/lu';
import { CiEdit } from 'react-icons/ci';
import toast from 'react-hot-toast';
import { useEffect } from 'react';




const AllEvent = () => {
   
    const { data, refetch } = useGetAllEventQuery()
     const [deleting] = useDeleteEventMutation()
    
    


    const deletehandler = async (id) => {
        
        try {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    const deleted = await deleting(id).unwrap()
                    if (deleted.status === 200) {
                        refetch()
                        toast.success(deleted?.message || 'product deleted')
                    }
                }
            });

        } catch (err) {
            toast.error(err?.data?.message || 'faild to delete product')
        }
    }


    const columns = [
        {
            title: "SL no.",
            dataIndex: "slNo",
            render: (text, record, index) => index + 1,
            key: "slNo",
        },
        {
            title: "Event Name",
            dataIndex: "event name",
            render: (text, record) => (
                <div className='flex items-center gap-2'>
                    <img className='w-8 h-8 object-cover rounded-full' src={record?.image} alt="" />
                    <span>{record?.name}</span>
                </div>
            ),
            key: "user name",
        },
        {
            title: "Event Fee",
            dataIndex: "price",
            render: (text, record) => (
                <div className='flex items-center gap-2'>
                    <span>${record?.price}</span>
                </div>
            ),
            key: "eventName",
        },
        {
            title: "event For",
            dataIndex: "memberType",
            render: (text, record) => (
                <span>{record?.memberType?.map(v => <Tag> {v}</Tag>)}</span>
            ),
            key: "member",
        },
        {
            title: "Event Date",
            dataIndex: "eventDate",
            render: (text, record) => (
                
                <span>{moment(record?.date).format("MMM Do YYYY")}</span>
            ),
            key: "eventDate",
        },
        {
            title: "Location",
            dataIndex: "location",
            render: (text, record) => (
                <span>{record?.location}</span>
            ),
            key: "location",
            ellipsis: true,
        },
        {
            title: 'Action',
            render: (text, record) => (
                <div className='flex items-center gap-4'>
                    <button onClick={() => deletehandler(record?._id)}><LuTrash2 className='size-5 text-red-500 cursor-pointer' /></button>
                    <Link to={`/update-event/${record?._id}`}><CiEdit className='size-5 cursor-pointer' /></Link>
                </div>
            ),
        },
        
    ];

    useEffect(() => {
        refetch()
    }, [refetch])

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

        </div>
    );
};

export default AllEvent;