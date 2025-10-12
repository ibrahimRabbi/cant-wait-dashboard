
import style from './signin.module.css'
import toast from 'react-hot-toast';
import { useState } from 'react';
import OTPInput from 'react-otp-input';
import { useLocation, useNavigate } from 'react-router';
import { useVerifyOtpMutation } from '../../redux/features/auth/authApi';

const VerifyOtp = () => {

    const navigate = useNavigate()
    const { state } = useLocation()
    
    const [otp, setOtp] = useState("");
    const [verifyotp] = useVerifyOtpMutation()


 
    const verifyOtpHandler = async () => {

        try {
            const verifiying = await verifyotp({ otp, email:state }).unwrap()

            if (verifiying.status === 200) {
                toast.success(verifiying?.message);
                navigate(`/reset-password`, {state:state});
            }
        } catch (err) {
            toast.error(err?.data?.message || 'something went wrong')
        }
    }



    return (
        <section className={`w-full min-h-screen ${style.Signin}`}>
            <div className='flex items-center justify-center pt-40'>
                <div className=''>
                    <div className='text-center flex flex-col items-center justify-center  text-white w-[550px]'>
                        <img src="../../../public/Logo.png" alt="" srcset="" />
                        <p className='text-4xl mt-4'>Verify Email</p>
                        <p className='text-sm mt-4'>Please Check your Email And enter the OTP</p>
                    </div>

                    <div className='w-[550px]'>
                        <OTPInput
                            value={otp}
                            onChange={setOtp}
                            numInputs={6}
                            inputStyle={{
                                height: "52px",
                                width: "55px",
                                color: 'white',
                                background: "transparent",
                                border: "1px solid white",
                                borderRadius: "10px",
                                outline: "none",
                                marginLeft: '15px'
                            }}
                            renderSeparator={<span className="md:w-6"> </span>}
                            renderInput={(props) => (
                                <input {...props} className="sm:w-[60px]" />
                            )}
                        />
                        <button onClick={verifyOtpHandler} className='p-3 mt-8 w-full bg-[#C27F30] text-white rounded-lg cursor-pointer'>Verify OTP</button>
                        <div className='flex justify-between items-center mt-5'>
                            <p className='text-white'>Dont Recived A code?</p>
                            <button className='font-semibold text-white text-lg hover:underline cursor-pointer'>Resend</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VerifyOtp;