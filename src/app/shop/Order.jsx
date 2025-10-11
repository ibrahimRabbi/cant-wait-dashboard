import { Button, Modal, Pagination, Table, Tag } from "antd";
import { useState } from "react";
import OrderModal from "../../components/ui/OrderModal";
import FilterIng from "../userManagment/FilterIng";
import { Input, Select } from 'antd';
import React from 'react';
import { BsFilter } from 'react-icons/bs';
import { TbSearch } from 'react-icons/tb';
import { useGetAllOrdersQuery } from "../../redux/features/order/orderApi";
import moment from "moment";



const Order = () => {

  const [current, setCurrent] = useState(1);
  const limit = 10;
  const [query, setQuery] = useState({ limit: limit, page: current });
  const [isOpen, setOpen] = useState(false)
  const { data, refetch } = useGetAllOrdersQuery(query)
  const [orderId, setOrderId] = useState(null)


  const onChange = page => {
    setCurrent(page);
  };


  const statusChange = (value) => {
    setQuery((prev) => ({
      ...prev,
      orderStatus: value,
    }));
  }


  
  const columns = [
    {
      title: "Product Name",
      dataIndex: "name",
      render: (name, record) => {
        return <div className="flex items-center gap-2">
          <img className="w-10 h-10 rounded-full object-cover" src={record?.productId?.image} alt="" />
          <span>{record?.productId?.title}</span>
        </div>
      },
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price, record) => `$${record?.productId?.price}`,
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
    },
    {
      title: "Color",
      dataIndex: "color",
      render: (color) => (
        <Tag color={color} style={{ width: '30px', height: '30px', borderRadius: '50%' }}>
          &nbsp;
        </Tag>
      ),
      key: "color",
    },
    {
      title: "Status",
      dataIndex: "orderStatus",
      key: "status",
      render: (status) => {
        let color = "";
        switch (status?.toLowerCase()) {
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
      dataIndex: "createdAt",
      render: (date) => moment(date).format("MMM Do YYYY"),
      key: "date",
    },
    {
      title: "Action",
      render: (text, record) => {
        return <Button onClick={() => {
          setOpen(true)
          setOrderId(record?._id)
        }}>Order Detsils</Button>
      }
    },
  ];

  return (
    <div>
      <div className='flex items-center justify-end gap-5'>
        {/* <Input style={{ padding: '8px', width: '300px' }} prefix={<TbSearch />} placeholder="search here..." /> */}
        <Select
          onChange={statusChange}
          placeholder="filter by status"
          style={{ width: '300px', height: '40px', }}
          options={[
            { value: 'pending', label: 'pending' },
            { value: 'confirmed', label: 'confirmed' },
            { value: 'delivered', label: 'delivered' },
            { value: 'on-hold', label: 'on hold' },
          ]}
        />
      </div>
      <Table
        style={{ marginTop: '30px' }}
        columns={columns}
        dataSource={data?.data}
        pagination={false}
        tableLayout="fixed"
      />
      <div className="flex justify-center items-center mt-10">
        <Pagination current={current} onChange={onChange} total={data?.meta?.totalData} />
      </div>
      <Modal
        open={isOpen}
        footer={false}
        width={800}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <OrderModal refetch={refetch} setOpen={setOpen} id={orderId} />
      </Modal>
    </div>
  );
};

export default Order;