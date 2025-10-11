import { Link, useNavigate } from 'react-router';
import style from './signin.module.css'
import { Button, Checkbox, Form, Input } from 'antd';
import toast from 'react-hot-toast';
import { useAdminSignMutation } from '../../redux/features/auth/authApi';

const SignIn = () => {
    const [signin] = useAdminSignMutation()
    const navigate = useNavigate()

    const onFinish = async (values) => {
        try {
            const signed = await signin(values).unwrap()
            if (signed.status === 200) {
                toast.success(signed.message)
                document.cookie = `adminToken=${signed?.token}`
                navigate('/')
            }
        } catch (err) {
            toast.error(err?.data?.message || err?.message || 'something went wrong please try again')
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

                        <Form.Item
                            label={<p className='text-white'>Password</p>}
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password style={{ padding: '10px' }} placeholder='enter password' />
                        </Form.Item>

                        <Form.Item name="remember" valuePropName="checked" label={null}>
                            <div className='flex items-center justify-between'>
                                <Checkbox style={{ color: 'white' }}>Remember me</Checkbox>
                                <Link className='underline text-white' to='/'>Forget password?</Link>
                            </div>
                        </Form.Item>

                        <Form.Item label={null}>
                            <Button style={{ width: '100%', padding: '20px', background: '#dda62e' }} type="primary" htmlType="submit">
                                Submit
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </section>
    );
};

export default SignIn;