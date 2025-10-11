// import FilterIng from './FilterIng';
// import TableComponent from '../../components/TableComponent';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Button, Pagination, Table, Tag } from 'antd';
import { Trash, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import moment from 'moment';
import { useDeletedUserMutation, useGetStatusBasedUserQuery } from '../../redux/features/user/userApi';



const CommonComponent = ({status}) => {

    const [currentPage, setCurrentPage] = useState(1);
    const limit = 5;

    const { data, refetch, isError, isLoading, error } = useGetStatusBasedUserQuery({
        page: currentPage,
        limit: limit,
        status: status
    })
     
     
    const [deleted] = useDeletedUserMutation()
    const navigate = useNavigate()

    useEffect(() => {
        refetch()
    }, [refetch])

    if (isLoading) return <p>Loading...</p>;

    if (isError) {
        toast.error(error?.data?.message || "Something went wrong");
        return null;
    }



    const columns = [
        {
            title: 'User',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Address',
            dataIndex: 'country',
            render: (_, record) => <p>{record?.state}, {record?.country}</p>,
        },
        {
            title: 'Age',
            dataIndex: 'age',
            render: (_, record) => <p>{record?.age}</p>,
        },
        {
            title: 'create Date',
            dataIndex: 'createdAt',
            render: (_, record) => <p>{moment(record?.createdAt).format("MMM Do YY")}</p>,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            render: (_, record) => <Tag color={record?.status === 'banned' ? 'red' : record?.status === 'approved' ? 'green' : 'blue'}>{record?.status}</Tag>,
        },

        {
            title: 'Action',
            dataIndex: '',
            render: (_, record) => {
                return (
                    <div className='flex items-center gap-2.5'>
                        <Button><Link to={`/user-managment/${record?._id}`}>View Details</Link></Button>
                        <div onClick={() => removeUserHandler(record?._id)} ><Trash2 className='size-5 text-red-600 cursor-pointer' /></div>
                    </div>
                )
            },
        },
    ];



    const removeUserHandler = async (id) => {
        Swal.fire({
            title: "Remove User",
            text: "Are you sure to want remove this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const deleting = await deleted(id).unwrap()
                if (deleting.status === 200) {
                    toast.success('user removed successfully')
                    refetch()
                    navigate('/')
                }
            }
        });
    }




    return (
        <div>
            {/* <FilterIng /> */}
            <div className='mt-12'>
                <div>
                    <Table
                        columns={columns}
                        dataSource={data?.user}
                        rowKey={(record) => record._id || record.id}
                        childrenColumnName="antdChildren"
                        pagination={false}
                    />
                </div>
                <div className='mt-12 flex justify-center items-center'>
                    <Pagination
                        current={currentPage}
                        onChange={page => setCurrentPage(page)}
                        total={data?.meta?.totalData}
                        pageSize={limit}
                    />
                </div>
            </div>
        </div>
    );
};

export default CommonComponent;

