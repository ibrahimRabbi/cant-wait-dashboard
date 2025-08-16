import { Button, DatePicker, Form, Input, InputNumber, Select, TimePicker } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import PhotoUploader from '../../components/ImageUploader';



const CreateEvent = () => {


    const format = 'HH:mm';

    const onFinish = values => {
        console.log('Success:', values);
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

    return (
        <div className='p-4 bg-[white] shadow-xl'>
            <p className='text-xl font-semibold mb-8'>Create Upcoming Event</p>
            <Form
                initialValues={{ remember: true }}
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
                        label="Gender Category"
                        name="gender"
                        style={{ width: '50%' }}
                        rules={[{ required: true, message: 'Please select gender category' }]}
                    >
                        <Select
                           placeholder='select member type'
                            style={{ height: '40px', width: '100%' }}
                            onChange={handleChange}
                            options={[
                                { value: 'VIP', label: 'VIP' },
                                { value: 'Premium', label: 'Premium' },
                                { value: 'Standard', label: 'Standard' },
                            ]}
                        />
                    </Form.Item>

                </div>

                <Form.Item
                    label="Description"
                    name="descriptioin"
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
                        name="capacity"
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
                        rules={[{ required: true, message: 'event date is required' }]}
                    >
                        <DatePicker onChange={onDateChange} style={{ padding: '8px',width:'100%'}} />
                    </Form.Item>

                    <Form.Item
                        label="Event Time"
                        name="time"
                        style={{ width: '100%' }}
                        rules={[{ required: true, message: 'event time is required' }]}
                    >
                       <TimePicker format={format}  style={{padding:'8px', width:'100%'}}/>
                    </Form.Item>
                </div>

                <div className='mt-8'>
                    <PhotoUploader title='Attatch product photo' />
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

export default CreateEvent;