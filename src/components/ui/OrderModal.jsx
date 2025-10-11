import { Select } from 'antd';
import React from 'react';
import { FaUser, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaRegClock } from "react-icons/fa";
import { PiPrinterLight } from 'react-icons/pi';
import { useGetOrderByIdQuery, useUpdateOrderMutation } from '../../redux/features/order/orderApi';
import moment from 'moment';
import toast from 'react-hot-toast';

const OrderModal = ({id, setOpen, refetch}) => {
const {data} = useGetOrderByIdQuery(id);
const [updateOrder] = useUpdateOrderMutation()




    const handleChange = async (value) => {
       
        try{
            const updated = await updateOrder({id: id, data: {orderStatus: value}}).unwrap()
            if(updated?.status === 200){
                refetch()
                toast.success(updated?.message)
                setOpen(false)
            }
        }catch(err){
            toast.error(err?.data?.message || 'Failed to update order status')
        }
    };



    return (
        <div className="">
            <div>
                <span className="font-medium bg-[#CE9959] text-white p-2">Order Processing</span>


                <div className="flex justify-between items-start mt-6">
                    <div className="flex  gap-4">
                        <img className='w-20 h-15 rounded-xl object-cover' src={data?.data?.productId?.image} alt="" />
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-1">{data?.data?.productId?.title}</h2>
                            <p className="text-gray-500 text-sm mb-3">order date : {moment(data?.data?.createdAt).format("MMM Do YY")}</p>
                        </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">${data?.data?.productId?.price}</p>
                </div>

                <div  className='flex items-center justify-end gap-2 mt-2'>
                    <PiPrinterLight className='size-6' />
                    <Select
                       placeholder='change order status'
                        style={{ height: '40px', width: '25%' }}
                        onChange={handleChange}
                        options={[
                            { value: 'on-hold', label: 'On Hold' },
                            { value: 'cancelled', label: 'Cancelled' },
                            { value: 'confirmed', label: 'Confirmed' },
                            { value: 'delivered', label: 'delivered' },
                        ]}
                    />
                </div>
                {/* Receiver Info */}
                <div className=" mt-4">
                    <h3 className="text-lg font-bold text-gray-900 ">Receiver Information</h3>
                    <p className="text-gray-700"><span className="font-semibold">Name : </span>{data?.data?.reciverId?.name}</p>
                    <p className="text-gray-700"><span className="font-semibold">Address : </span>{data?.data?.reciverId?.city},{data?.data?.reciverId?.state}, {data?.data?.reciverId?.country}</p>
                    <p className="text-gray-700"><span className="font-semibold">Email:</span> {data?.data?.reciverId?.email}</p>
                    <p className="text-gray-700"><span className="font-semibold">Phone:</span> +1 234 567 890</p>
                </div>

                {/* Sender Info */}
                <div className="">
                    <h3 className="text-lg font-bold text-gray-900 mt-3">Sender Information</h3>
                    <p className="text-gray-700"><span className="font-semibold">Name : </span> {data?.data?.senderId?.name}</p>
                    <p className="text-gray-700"><span className="font-semibold">Address : </span> {data?.data?.senderId?.city},{data?.data?.senderId?.state}, {data?.data?.senderId?.country}</p>
                    <p className="text-gray-700"><span className="font-semibold">Email : </span> {data?.data?.senderId?.email}</p>
                    <p className="text-gray-700"><span className="font-semibold">Phone:</span> +1 987 654 321</p>
                </div>

                <div className="mt-3">
                    <h3 className="text-lg font-bold text-gray-900">Message</h3>
                    <p className="text-gray-700 leading-relaxed">
                        {data?.data?.message}
                    </p>
                </div>

                <div className="mt-3">
                    <h3 className="text-lg font-bold text-gray-900">Want to delivary</h3>
                    <p className="text-gray-700 leading-relaxed">
                        {moment(data?.data?.delivaryDate).format("MMM Do YY")}
                    </p>
                </div>


            </div>
        </div>
    );
};

export default OrderModal;