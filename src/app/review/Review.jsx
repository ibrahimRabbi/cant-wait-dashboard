import { Table, Button, Avatar, Tag, Pagination } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { LuTrash2 } from 'react-icons/lu';
import { CiEdit } from 'react-icons/ci';
import { Link } from 'react-router';
import {useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import { useDeleteReviewMutation, useGetReviewsQuery } from '../../redux/features/review/reviewApi';
import { IoIosStar } from 'react-icons/io';




export default function Review() {

    const [current, setCurrent] = useState(1);
    const limit = 5;
    const [deleting] = useDeleteReviewMutation()
    const { data: AllReview, refetch } = useGetReviewsQuery({ limit, page: current })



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


    const onChange = page => {
        setCurrent(page);
    };

    const columns = [
        {
            title: 'Sl. no.',
            dataIndex: 'slNo',
            render: (_, text, index) => {
                return <p>{index + 1}</p>
            }
        },
        {
            title: 'User Name',
            dataIndex: 'name',
            key: 'product',
            render: (text, record) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Avatar
                        src={record.userId?.profile}
                        size={40}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    />
                    <span>{record.userId?.name}</span>
                </div>
            ),
        },
        {
            title: 'Rating',
            dataIndex: 'rating',
            render: (text) => (
                <span className='flex gap-1 items-center text-lg'>{text}<IoIosStar className='text-amber-500' size={16} /></span>
            ),
        },

        {
            title: 'Message',
            dataIndex: 'message',
            render: (message) => (
                <>
                    <span>{message.slice(0, 25)}....</span>
                </>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'isApproved',
            render: (status) => (
                <>
                    <Tag color={status?  'green' : 'red'}>{status?  'approve' : 'pending'}</Tag>
                </>
            ),
        },

        {
            title: 'Action',
            render: (text, record) => (
                <div className='flex items-center gap-4'>
                    <Link to={`/reviews/${record?._id}`}><Button>View details</Button></Link>
                    <button onClick={() => deletehandler(record?._id)}>
                        <LuTrash2 className='size-5 text-red-500 cursor-pointer' />
                    </button>
                </div>

            ),
        },
    ]

    useEffect(() => {
        refetch()
    }, [current, refetch])


    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="m-0 text-lg font-semibold text-gray-800">All Product</h2>
                <Link to='/add-product'><Button type="primary" icon={<PlusOutlined />} style={{ backgroundColor: '#C27F30' }}>Add Product</Button></Link>

            </div>

            <Table
                columns={columns}
                dataSource={AllReview?.data}
                pagination={false}
            />

            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={AllReview?.meta?.totalData} />
            </div>
        </div>

    );
}