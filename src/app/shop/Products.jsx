import { Table, Button, Avatar, Tag, Pagination } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { LuTrash2 } from 'react-icons/lu';
import { CiEdit } from 'react-icons/ci';
import { Link } from 'react-router';
import { useState } from 'react';

const columns = [
    {
        title: 'Sl. no.',
        dataIndex: 'slNo',
        key: 'slNo',
        align: 'left',
    },
    {
        title: 'Product',
        dataIndex: 'product',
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
        title: 'Create Date',
        dataIndex: 'createDate',
        key: 'createDate',

    },
    {
        title: 'Color',
        dataIndex: 'color',
        key: 'color',

    },
    {
        title: 'Size',
        dataIndex: 'size',
        key: 'size',

    },
    {
        title: 'Gender',
        dataIndex: 'gender',
        key: 'gender',

    },
    {
        title: 'Price',
        dataIndex: 'price',
        key: 'price',

    },
    {
        title: 'Description',
        dataIndex: 'description',
        key: 'description',
        render: (text) => (
            <div style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
            }}>
                {text}
            </div>
        ),
    },
    {
        title: 'Action',
        render: () => (
            <div className='flex items-center gap-4'>
                <button><LuTrash2 className='size-5 text-red-500 cursor-pointer' /></button>
                <button><CiEdit className='size-5 cursor-pointer' /></button>
            </div>
        ),
    },
]


const data = [
    {
        key: '1',
        slNo: '#1233',
        product: 'Men Watch',
        createDate: '12/04/24',
        color: 'Golden',
        size: 'S, M, L, XL, XXL',
        gender: 'Male',
        price: '$ 210.00',
        description: 'A luxurious Watch for the...',
        backgroundColor: '#8B4513',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '2',
        slNo: '#1233',
        product: 'Leather Bag',
        createDate: '12/04/24',
        color: 'Black',
        size: 'S, M, L',
        gender: 'Female',
        price: '$ 210.00',
        description: 'A luxurious Leather Bag...',
        backgroundColor: '#654321',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '3',
        slNo: '#1233',
        product: 'White Lili Flower',
        createDate: '12/04/24',
        color: 'White',
        size: '------',
        gender: 'Both',
        price: '$ 210.00',
        description: 'A luxurious White Lili Fl...',
        backgroundColor: '#90EE90',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '4',
        slNo: '#1233',
        product: 'Men Watch',
        createDate: '12/04/24',
        color: 'Golden',
        size: 'S, M, L, XL, XXL',
        gender: 'Male',
        price: '$ 210.00',
        description: 'A luxurious Watch for the...',
        backgroundColor: '#8B4513',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '5',
        slNo: '#1233',
        product: 'Leather Bag',
        createDate: '12/04/24',
        color: 'Black',
        size: 'S, M, L',
        gender: 'Female',
        price: '$ 210.00',
        description: 'A luxurious Leather Bag...',
        backgroundColor: '#654321',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '6',
        slNo: '#1233',
        product: 'White Lili Flower',
        createDate: '12/04/24',
        color: 'White',
        size: '------',
        gender: 'Both',
        price: '$ 210.00',
        description: 'A luxurious White Lili Fl...',
        backgroundColor: '#90EE90',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '7',
        slNo: '#1233',
        product: 'Men Watch',
        createDate: '12/04/24',
        color: 'Golden',
        size: 'S, M, L, XL, XXL',
        gender: 'Male',
        price: '$ 210.00',
        description: 'A luxurious Watch for the...',
        backgroundColor: '#8B4513',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '8',
        slNo: '#1233',
        product: 'Leather bag',
        createDate: '12/04/24',
        color: 'Black',
        size: 'S, M, L',
        gender: 'Female',
        price: '$ 210.00',
        description: 'A luxurious Leather Bag...',
        backgroundColor: '#654321',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
    {
        key: '9',
        slNo: '#1233',
        product: 'White Lili Flower',
        createDate: '12/04/24',
        color: 'White',
        size: '------',
        gender: 'Both',
        price: '$ 210.00',
        description: 'A luxurious White Lili Fl...',
        backgroundColor: '#90EE90',
        image: 'https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg',
    },
];



export default function ProductTable() {

    const [current, setCurrent] = useState(3);
    const onChange = page => {
        console.log(page);
        setCurrent(page);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="m-0 text-lg font-semibold text-gray-800">All Product</h2>
                <Button type="primary" icon={<PlusOutlined />} style={{ backgroundColor: '#C27F30' }}><Link to='/add-product'>Add Product</Link></Button>
            </div>

            <Table
                columns={columns}
                dataSource={data}
                pagination={false}
            />

            <div className='mt-10 flex justify-center items-center'>
                <Pagination current={current} onChange={onChange} total={50} />
            </div>
        </div>

    );
}