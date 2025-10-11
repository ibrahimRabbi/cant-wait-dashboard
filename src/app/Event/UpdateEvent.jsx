import { Button, DatePicker, Form, Input, InputNumber, Select, TimePicker } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import PhotoUploader from '../../components/ImageUploader';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router';
import { useGetSingleEventQuery, useUpdateEventMutation } from '../../redux/features/bookEvent/bookEventApi';









const UpdateEventForm = () => {

    const navigate = useNavigate();
    const [updateEvent] = useUpdateEventMutation();
    const { id } = useParams()
    const { data, isLoading } = useGetSingleEventQuery(id)
    const [image, setImage] = useState(null);
    const eventDate = data?.data?.date
    const eventTime = data?.data?.start_time
    const format = 'HH:mm';



    const onFinish = async (values) => {

        const data = {
            ...values,
            date: values?.date ? values?.date?.format('YYYY-MM-DD') : eventDate,
            start_time: values?.start_time ? values?.start_time?.format('HH:mm') : eventTime,
        }

        const formData = new FormData();

        try {
                formData.append('data', JSON.stringify(data));
               if (image) {
                    formData.append('file', image);
               }

                const adding = await updateEvent({id, data:formData}).unwrap();

                if (adding?.status === 200) {
                    toast.success(adding?.message || 'Product added successfully');
                    navigate('/events/all-events');
                }
           
        } catch (error) {
            toast.error(error?.data?.message || 'failed to add product');
        }
    };

    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };

    const handleChange = value => {
        console.log(`selected ${value}`);
    };

    const onDateChange = (date, dateString) => {
        console.log(date, dateString);
    };



 



    if (isLoading) {
        return <div>Loading...</div>
    }

    return (
        <div className='p-4 bg-[white] shadow-xl'>
            <p className='text-xl font-semibold mb-8'>Create Upcoming Event</p>
            <Form
                initialValues={
                    {
                        name: data?.data?.name,
                        memberType: data?.data?.memberType,
                        description: data?.data?.description,
                        price: data?.data?.price,
                        location: data?.data?.location,
                        availableSeats: data?.data?.availableSeats,
                    }
                }
                onFinish={onFinish}
                layout='vertical'
                onFinishFailed={onFinishFailed}
                autoComplete="off"
            >

                <div className='flex items-center gap-8'>
                    <Form.Item
                        label="Event Name"
                        name="name"
                        style={{ width: '50%' }}
                        rules={[{ required: true, message: 'event name is required' }]}
                    >
                        <Input placeholder='type product name...' style={{ padding: '8px', width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        label="Member Type"
                        name="memberType"
                        style={{ width: '50%' }}
                        rules={[{ required: true, message: 'Please select gender category' }]}
                    >
                        <Select
                            mode="multiple"
                            allowClear
                            style={{ width: '100%' }}
                            placeholder="Please select"
                            onChange={handleChange}
                            options={[
                                { value: 'premium', label: 'Premium' },
                                { value: 'standard', label: 'Standard' },
                                { value: 'trial', label: 'Free trail' },
                            ]}
                        />

                    </Form.Item>

                </div>

                <Form.Item
                    label="Description"
                    name="description"
                    style={{ width: '100%', marginTop: '10px' }}
                    rules={[{ required: true, message: 'describe here about event...' }]}
                >
                    <TextArea rows={7} placeholder='type product name...' style={{ padding: '8px', width: '100%' }} />
                </Form.Item>

                <div className='grid grid-cols-3 gap-6 mt-10'>
                    <Form.Item
                        label="Price ($)"
                        name="price"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'price value is required' }]}
                    >
                        <InputNumber min={1} max={10000} defaultValue={150} style={{ width: '100%', height: '40px' }} />
                    </Form.Item>
                    <Form.Item
                        label="Location"
                        name="location"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'location is required' }]}
                    >
                        <Input placeholder='type product name...' style={{ padding: '8px' }} />
                    </Form.Item>

                    <Form.Item
                        label="Capacity"
                        name="availableSeats"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'Please input your username!' }]}
                    >
                        <InputNumber placeholder='type capacity number' min={1} max={10000} style={{ width: '100%', height: '40px' }} />
                    </Form.Item>
                </div>

                <div className='grid grid-cols-2 gap-6 mt-6'>
                    <Form.Item
                        label="Event Date"
                        name="date"
                        style={{ width: '100%' }}
                    // rules={[{ required: true, message: 'event date is required' }]}
                    >
                        <DatePicker onChange={onDateChange} style={{ padding: '8px', width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        label="Event Time"
                        name="start_time"
                        style={{ width: '100%' }}
                    //rules={[{ required: true, message: 'event time is required' }]}
                    >
                        <TimePicker format={format} style={{ padding: '8px', width: '100%' }} />
                    </Form.Item>
                </div>

                <div className='mt-8'>
                    <PhotoUploader setImage={setImage} title='Attatch Event photo' />
                </div>
                <hr className='mt-12 text-gray-300' />
                <div className='flex gap-4 justify-end items-center mt-6'>
                    <button className='px-8 py-2 border border-gray-400 hover:bg-gray-100 rounded-4xl text-base'>Cancel</button>
                    <button type='submit' className='px-10 py-2 rounded-4xl bg-[#C27F30] hover:bg-[#b87325] text-white text-base'>Publish</button>
                </div>
            </Form>
        </div>
    );
};

export default UpdateEventForm;