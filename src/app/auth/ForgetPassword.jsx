
import style from './signin.module.css'
import { Button, Checkbox, Form, Input } from 'antd';
import toast from 'react-hot-toast';
import { useSendOtpMutation } from '../../redux/features/auth/authApi';
import { useNavigate } from 'react-router';


const ForgetPassword = () => {
    const [sendOtp] = useSendOtpMutation()
    const navigate = useNavigate()

    const onFinish = async (values) => {

        try {
            const forgetten = await sendOtp(values).unwrap()
           
            if (forgetten.status === 200) {
                toast.success(forgetten?.message);
                navigate(`/verify`, {state:values.email});
            }
        } catch (err) {
            toast(err?.data?.message || 'something went wrong')
        }

    };

    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };

    return (
        <section className={`w-full min-h-screen ${style.Signin}`}>
            <div className=' flex items-center justify-center pt-40'>
                <div className='w-[30%]'>
                    <div className='flex flex-col items-center justify-center'>
                        <img src="../../../public/Logo.png" alt="" srcset="" />
                        <div className='text-center'>
                            <p className='text-white text-3xl'>Welcome Back</p>
                            <p className='text-white'>Enter your Details</p>
                        </div>
                    </div>
                    <Form
                        name="basic"
                        layout='vertical'
                        style={{ width: '100%' }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        autoComplete="off"
                    >
                        <Form.Item
                            label={<p className='text-white'>Email</p>}
                            name="email"
                            rules={[{ required: true, message: 'Please input your email!' }]}
                        >
                            <Input style={{ padding: '10px' }} placeholder='enter email' />
                        </Form.Item>

                        <Form.Item label={null}>
                            <Button style={{ width: '100%', padding: '20px', background: '#dda62e' }} type="primary" htmlType="submit">
                                Get Otp
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </section>
    );
};

export default ForgetPassword;