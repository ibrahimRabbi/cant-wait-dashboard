import { Table, Button, Avatar, Tag, Pagination } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { LuTrash2 } from 'react-icons/lu';
import { CiEdit } from 'react-icons/ci';
import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { useDeleteProductMutation, useGetProductsQuery } from '../../redux/features/shop/shopApi';

import toast from 'react-hot-toast';
import Swal from 'sweetalert2';




export default function ProductTable() {

    const [current, setCurrent] = useState(1);
    const limit = 5;
    const { data, refetch } = useGetProductsQuery({ limit, page: current });
    const [deleting] = useDeleteProductMutation()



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
            }).then( async(result) => {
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
            title: 'Product',
            dataIndex: 'title',
            key: 'product',
            render: (text, record) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Avatar
                        src={record.image}
                        size={40}
                        style={{
                            backgroundColor: record.backgroundColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    />
                    <span>{text}</span>
                </div>
            ),
        },
        {
            title: 'Color',
            dataIndex: 'colors',
            render: (colors) => (
                <>
                    {colors.map((color, index) => (
                        <Tag color={'green'} key={index} style={{ border: '1px', borderColor: 'gray', borderRadius: '4px' }}>{color}</Tag>

                    ))}
                </>
            ),
        },
        {
            title: 'Size',
            dataIndex: 'sizes',
            render: (sizes) => (
                <>
                    {sizes.map((color, index) => (
                        <Tag color={'blue-inverse'} key={index} style={{ borderRadius: '4px' }}>{color}</Tag>

                    ))}
                </>
            ),

        },
        {
            title: 'Gender',
            dataIndex: 'gender',
            key: 'gender',

        },
        {
            title: 'Price',
            dataIndex: 'price',
            render: (price) => (
                <>
                    <span>${price}</span>
                </>
            ),
        },
        // {
        //     title: 'Description',
        //     dataIndex: 'description',
        //     key: 'description',
        //     render: (text) => (
        //         <div style={{
        //             whiteSpace: 'nowrap',
        //             overflow: 'hidden',
        //             textOverflow: 'ellipsis'
        //         }}>
        //             {text}
        //         </div>
        //     ),
        // },
        {
            title: 'Action',
            render: (text, record) => (
                <div className='flex items-center gap-4'>
                    <button onClick={() => deletehandler(record?._id)}><LuTrash2 className='size-5 text-red-500 cursor-pointer' /></button>
                    <Link to={`/update-product/${record?._id}`}><CiEdit className='size-5 cursor-pointer' /></Link>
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
                dataSource={data?.data}
                pagination={false}
            />

            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={data?.meta?.totalData} />
            </div>
        </div>

    );
}