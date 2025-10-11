// import React from 'react';
// import { Button, Pagination, Table, Tag } from 'antd';
// import { Link, useNavigate } from 'react-router';
// import { Trash2 } from 'lucide-react';
// import Swal from 'sweetalert2';
// import { useDeletedUserMutation, useGetAllUserQuery } from '../redux/features/user/userApi';
// import toast from 'react-hot-toast';

// const TableComponent = ({ data }) => {

//     const [deleted] = useDeletedUserMutation()
//     const navigate = useNavigate()
//      const {refetch } = useGetAllUserQuery({});

//     const columns = [
//         {
//             title: 'User',
//             dataIndex: 'name',
//             key: 'name',
//         },
//         {
//             title: 'Email',
//             dataIndex: 'email',
//             key: 'email',
//         },
//         {
//             title: 'Address',
//             dataIndex: 'country',
//             render: (_, record) => <p>{record?.state}, {record?.country}</p>,
//         },
//         {
//             title: 'Age',
//             dataIndex: 'age',
//             render: (_, record) => <p>{record?.age}</p>,
//         },
//         {
//             title: 'create Date',
//             dataIndex: 'createdAt',
//             render: (_, record) => <p>{record?.createdAt}</p>,
//         },
//         {
//             title: 'Status',
//             dataIndex: 'status',
//             render: (_, record) => <Tag color={record?.status === 'banned' ? 'red' : record?.status === 'approved' ? 'green' : 'blue'}>{record?.status}</Tag>,
//         },

//         {
//             title: 'Action',
//             dataIndex: '',
//             render: (_, record) => {
//                 return (
//                     <div className='flex items-center gap-2.5'>
//                         <Button><Link to={`/user-managment/${record?._id}`}>View Details</Link></Button>
//                         <div className='cursor-pointer' onClick={() => removeUserHandler(record?._id)} ><Trash2 className='size-5 text-red-600' /></div>
//                     </div>
//                 )
//             },
//         },
//     ];

//     const removeUserHandler = async (id) => {
//         Swal.fire({
//             title: "Remove User",
//             text: "Are you sure to want remove this user?",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonColor: "#3085d6",
//             cancelButtonColor: "#d33",
//             confirmButtonText: "Yes, remove it!"
//         }).then(async (result) => {
//             if (result.isConfirmed) {
//                 const deleting = await deleted(id).unwrap()
//                 if (deleting.status === 200) {
//                     toast.success('user removed successfully')
//                     refetch()
//                     navigate('/')
//                 }
//             }
//         });
//     }
//     return (
//         <div>
//             <Table
//                 columns={columns}
//                 dataSource={data}
//                 rowKey={(record) => record._id || record.id}
//                 childrenColumnName="antdChildren"
//                 pagination={false}
//             />
//         </div>

//     );
// };

// export default TableComponent;