import React, { useState } from 'react';
import { useLocation, useNavigate, } from 'react-router';
import { Form, Input } from 'antd';
import { Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import style from './signin.module.css'
import { useResetPasswordMutation } from '../../redux/features/auth/authApi';




const ResetPassword = () => {
    const [resetPassword] = useResetPasswordMutation();
    const navigate = useNavigate();
    const { state } = useLocation()
    const [loading, setLoading] = useState(false);

   
    const onFinish = async (values) => {
        setLoading(true);

        if (values.password !== values.confirm_password) {
            setLoading(false);
            toast.error('Passwords do not match!');
            return;
        }

        try {
            const res = await resetPassword({
                email: state,
                data: { password: values.password },
            }).unwrap();

            if (res.status === 200) {
                toast.success(res.message);
                navigate('/');
            }
        } catch (err) {
            toast.error(err?.data?.message || err?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-lg">
                Loading...
            </div>
        );
    }

    return (
        <section className={`w-full min-h-screen ${style.Signin}`}>

            <div className='flex items-center justify-center pt-44'>
                <div className="w-[30%]">
                    <div className='flex flex-col items-center justify-center'>
                        <img src="../../../public/Logo.png" alt="" srcset="" />
                        <div className='text-center'>
                            <h2 className="text-3xl font-semibold mb-2 text-white">Reset Password</h2>
                            <p className="text-sm text-white">
                                Your password must be 8–10 characters long.
                            </p>
                        </div>
                    </div>


                    <Form
                        name="resetPassword"
                        layout="vertical"
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        autoComplete="off"
                    >
                        <Form.Item
                            label={<span className='text-white'>New Password</span>}
                            name="password"
                            rules={[{ required: true, message: 'Please input your new password!' }]}
                        >
                            <Input.Password
                                prefix={<Lock className="w-4" />}
                                placeholder="Enter new password"
                                style={{ padding: '8px' }}
                            />
                        </Form.Item>

                        <Form.Item
                            label={<span className='text-white'>Confirm Password</span>}
                            name="confirm_password"
                            rules={[
                                { required: true, message: 'Please confirm your password!' },
                            ]}
                        >
                            <Input.Password
                                prefix={<Lock className="w-4" />}
                                placeholder="Confirm password"
                                style={{ padding: '8px' }}
                            />
                        </Form.Item>

                        <Form.Item>
                            <button
                                type="submit"
                                className="w-full bg-[#C27F30] cursor-pointer text-white rounded-md py-2 mt-3 hover:bg-[#a86d26] transition-all"
                            >
                                Update Password
                            </button>
                        </Form.Item>
                    </Form>
                </div>
            </div>
        </section>
    );
};

export default ResetPassword;
