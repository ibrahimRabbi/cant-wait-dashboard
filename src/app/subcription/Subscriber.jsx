import { Button, Table } from "antd";
import { Link } from "react-router";

// Sample data array for your Ant Design table
const tableData = [
    {
        key: '1',
        id: '45983934384394834',
        name: 'John Smith',
        cuntry: 'United States',
        createdAt: '2024-01-15',
        dob: '1990-05-20',
        gender: 'Male',
        role: 'Premium',
        validity: '2025-01-15',
        avatar: 'https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png'
    },
    {
        key: '2',
        id: '45983934384394835',
        name: 'Sarah Johnson',
        cuntry: 'Canada',
        createdAt: '2024-01-20',
        dob: '1992-09-10',
        gender: 'Female',
        role: 'Basic',
        validity: '2025-01-20',
        avatar: 'https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png'
    },
    {
        key: '3',
        id: '45983934384394836',
        name: 'Ahmed Rahman',
        cuntry: 'Bangladesh',
        createdAt: '2024-02-01',
        dob: '1988-03-15',
        gender: 'Male',
        role: 'Premium',
        validity: '2025-02-01',
        avatar: 'https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png'
    },
    {
        key: '4',
        id: '45983934384394837',
        name: 'Maria Garcia',
        cuntry: 'Spain',
        createdAt: '2024-02-10',
        dob: '1995-11-02',
        gender: 'Female',
        role: 'Standard',
        validity: '2025-02-10',
        avatar: 'https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png'
    },
    {
        key: '5',
        id: '45983934384394838',
        name: 'David Wilson',
        cuntry: 'Australia',
        createdAt: '2024-02-15',
        dob: '1991-07-22',
        gender: 'Male',
        role: 'Basic',
        validity: '2025-02-15',
        avatar: 'https://i.ibb.co.com/25TJLnd/handsome-businessman-suit-glasses-cross-arms-chest-look-removebg-preview-1.png'
    },
    // ... Add DOB & validity for rest of the objects in the same format
];

const columns = [
    {
        title: 'SL. No',
        render: (_, record, index) => (
            <div className='flex items-center gap-2'>  
                <p className='text-[14px] font-medium'>{index + 1}</p>
            </div>
        ),
    },
    {
        title: 'Name',
        dataIndex: 'name',
        render: (text, record) => (
            <div className='flex items-center gap-2'>
                <img 
                    width={40} 
                    height={40} 
                    className='rounded-full ring-1' 
                    src={record.avatar} 
                    alt={record.name} 
                />
                <p className='text-[14px] font-medium'>{record.name}</p>
            </div>
        ),
    },
    {
        title: 'Country',
        dataIndex: 'cuntry',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Date of Birth',
        dataIndex: 'dob',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Joining Date',
        dataIndex: 'createdAt',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Gender',
        dataIndex: 'gender',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Subscription',
        dataIndex: 'role',
        render: text => <p>{text}</p>,
    },
    {
        title: 'Validity',
        dataIndex: 'validity',
        render: text => <p>{text}</p>,
    }
];

const Subscriber = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-5 mt-5">
                <p className="text-xl">All Subscriber</p>
                <Button style={{backgroundColor:'#C27F30',color:'white'}}><Link to='/subscription'>Subscriptions</Link></Button>
            </div>
            <Table pagination={false} tableLayout="auto" columns={columns} dataSource={tableData} />
        </div>
    );
};

export default Subscriber;
