import { Select } from 'antd';
import React from 'react';
import { FaUser, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaRegClock } from "react-icons/fa";
import { PiPrinterLight } from 'react-icons/pi';

const OrderModal = () => {

    const handleChange = value => {
        console.log(`selected ${value}`);
    };

    return (
        <div className="">
            <div>
                <span className="font-medium bg-[#CE9959] text-white p-2">Order Processing</span>


                <div className="flex justify-between items-start mt-6">
                    <div className="flex  gap-4">
                        <img className='w-20 h-15 rounded-xl object-cover' src="https://i.ibb.co.com/zXwgMGR/469485458-1113580023892362-4640270459255473691-n.jpg" alt="" />
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-1">Men Watch</h2>
                            <p className="text-gray-500 text-sm mb-3">Order No: #5555545</p>
                        </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">$10.22</p>
                </div>

                <div  className='flex items-center justify-end gap-2 mt-2'>
                    <PiPrinterLight className='size-6' />
                    <Select
                       placeholder='change order status'
                        style={{ height: '40px', width: '25%' }}
                        onChange={handleChange}
                        options={[
                            { value: 'on hold', label: 'On Hold' },
                            { value: 'cancelled', label: 'Cancelled' },
                            { value: 'confirmed', label: 'Confirmed' },
                        ]}
                    />
                </div>
                {/* Receiver Info */}
                <div className=" mt-4">
                    <h3 className="text-lg font-bold text-gray-900 ">Receiver Information</h3>
                    <p className="text-gray-700"><span className="font-semibold">Name:</span> Salmon Linton</p>
                    <p className="text-gray-700"><span className="font-semibold">Address:</span> 1234 Broadway Ave, Apartment 5B, New York, NY 10001, USA</p>
                    <p className="text-gray-700"><span className="font-semibold">Email:</span> salmon@example.com</p>
                    <p className="text-gray-700"><span className="font-semibold">Phone:</span> +1 234 567 890</p>
                </div>

                {/* Sender Info */}
                <div className="">
                    <h3 className="text-lg font-bold text-gray-900 mt-3">Sender Information</h3>
                    <p className="text-gray-700"><span className="font-semibold">Name:</span> John Doe</p>
                    <p className="text-gray-700"><span className="font-semibold">Address:</span> 5678 Market Street, Los Angeles, CA, USA</p>
                    <p className="text-gray-700"><span className="font-semibold">Email:</span> john@example.com</p>
                    <p className="text-gray-700"><span className="font-semibold">Phone:</span> +1 987 654 321</p>
                </div>

                <div className="mt-3">
                    <h3 className="text-lg font-bold text-gray-900">Message</h3>
                    <p className="text-gray-700 leading-relaxed">
                        I hope you love this, don’t hesitate to let me know you like or not, I am writing for your response.
                    </p>
                </div>


            </div>
        </div>
    );
};

export default OrderModal;