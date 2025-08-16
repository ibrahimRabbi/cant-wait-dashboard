import { Button, Modal, Pagination, Table, Tag } from "antd";
import { useState } from "react";
import OrderModal from "../../components/ui/OrderModal";
import FilterIng from "../userManagment/FilterIng";
import { Input, Select } from 'antd';
import React from 'react';
import { BsFilter } from 'react-icons/bs';
import { TbSearch } from 'react-icons/tb';



const tableData = [
  {
    key: '1',
    productName: 'Classic Polo Shirt',
    price: 1200,
    size: 'M',
    color: 'Navy Blue',
    status: 'Pending',
    orderDate: '2025-08-10',
  },
  {
    key: '2',
    productName: 'Relax Fit T-Shirt',
    price: 950,
    size: 'L',
    color: 'White',
    status: 'Shipped',
    orderDate: '2025-08-09',
  },
  {
    key: '3',
    productName: 'Formal Pants',
    price: 1850,
    size: '32',
    color: 'Black',
    status: 'Delivered',
    orderDate: '2025-08-05',
  },
  {
    key: '4',
    productName: 'Slim Fit Trousers',
    price: 1750,
    size: '34',
    color: 'Khaki',
    status: 'Cancelled',
    orderDate: '2025-08-03',
  },
  {
    key: '5',
    productName: 'Hooded Sweatshirt',
    price: 2100,
    size: 'XL',
    color: 'Grey',
    status: 'Delivered',
    orderDate: '2025-08-01',
  },
];





const Order = () => {

  const [current, setCurrent] = useState(1);
  const [isOpen, setOpen] = useState(false)
  const onChange = page => {
    console.log(page);
    setCurrent(page);
  };

  const columns = [
    {
      title: "Product Name",
      dataIndex: "productName",
      key: "productName",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => `${price}`,
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
    },
    {
      title: "Color",
      dataIndex: "color",
      key: "color",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = "";
        switch (status.toLowerCase()) {
          case "pending":
            color = "orange";
            break;
          case "shipped":
            color = "blue";
            break;
          case "delivered":
            color = "green";
            break;
          case "cancelled":
            color = "red";
            break;
          default:
            color = "gray";
        }
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
    },
    {
      title: "Action",
      render: () => {
        return <Button onClick={() => setOpen(true)}>Order Detsils</Button>
      }
    },
  ];

  return (
    <div>
      <div className='flex items-center justify-end gap-5'>
        <Input style={{ padding: '8px',width:'300px' }} prefix={<TbSearch />} placeholder="search here..." />
        <Select
          placeholder="sort By"
          style={{ width: '300px', height: '40px', }}
          options={[
            { value: 'jack', label: 'Jack' },
            { value: 'lucy', label: 'Lucy' },
            { value: 'Yiminghe', label: 'yiminghe' },
          ]}
        />
      </div>
      <Table
        style={{ marginTop: '30px' }}
        columns={columns}
        dataSource={tableData}
        pagination={false}
        tableLayout="fixed"
      />
      <div className="flex justify-center items-center mt-10">
        <Pagination current={current} onChange={onChange} total={50} />
      </div>
      <Modal
        open={isOpen}
        footer={false}
        width={800}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <OrderModal />
      </Modal>
    </div>
  );
};

export default Order;