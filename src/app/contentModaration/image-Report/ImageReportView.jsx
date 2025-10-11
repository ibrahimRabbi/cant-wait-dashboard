import { Button, Image } from "antd";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useBannedUserMutation, useGetSingleReportQuery } from "../../../redux/features/imageReport/imageReportApi";
import moment from "moment";
import toast from "react-hot-toast";
import { socket } from "../../../lib/socket";


const ImageReportView = () => {
    const [selectedDuration, setSelectedDuration] = useState('');
    const [warningMessage, setWarningMessage] = useState('');
    const { reportId } = useParams()
    const { data, isLoading, error, isError } = useGetSingleReportQuery(reportId)
    const [dannedUser] = useBannedUserMutation()
    const navigate = useNavigate()
 
    
    
    const bannedHandler = async () => {
        try {
            const values = {
                id: data?.data?.userId?._id,
                data: {
                    duration: selectedDuration,
                    reportId
                }
            }
            const banneded = await dannedUser(values).unwrap()

            if (banneded.status === 200) {
                const notificationData = {
                    userId: data?.data?.userId?._id,
                    title: "Account Restricted ⚠️",
                    message: `Your account has been temporarily suspended for ${selectedDuration} days due to policy violations.`,
                    link: '/',
                    isRead: false
                }
                socket.emit('send_Notification', notificationData)
                toast.success(`user banned for ${selectedDuration} days`)
                navigate('/content-modaration')
            }
        } catch (err) {
            toast.error(err?.data?.message || 'faild to banned user')
        }
    }

    const warninghandler = async () => {

        const notificationData = {
            userId: data?.data?.userId?._id,
            title: "Please review your recent activity.",
            message: warningMessage,
            link: '/',
            isRead: false
        }
        socket.emit('send_Notification', notificationData)
        toast.success(`warning message has been sent`)
        navigate('/content-modaration')
    }

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (isError) {
        console.log(error?.data?.message)
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-semibold text-gray-900">{data?.data?.imageUrl ? 'Image Report': 'Profile Report'}</h1>
                    <span className="text-sm text-gray-500">Report Issue Date : {moment(data?.data?.createdAt).format("MMM Do YY")}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Report Information */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Reporter and Reported User Info */}
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Reporter Information */}
                                <div>
                                    <h3 className="text-sm font-medium text-gray-600 mb-3">Reporter Information</h3>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            <span className="text-gray-600">Name: </span>
                                            <span className="text-gray-900">{data?.data?.reporterId?.name}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Address: </span>
                                            <span className="text-gray-900">{data?.data?.reporterId?.state}, {data?.data?.reporterId?.country}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Email: </span>
                                            <span className="text-gray-900">{data?.data?.reporterId?.email}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Reported User */}
                                <div>
                                    <h3 className="text-sm font-medium text-gray-600 mb-3">Reported User</h3>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            <span className="text-gray-600">Name: </span>
                                            <span className="text-gray-900">{data?.data?.userId?.name}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Address: </span>
                                            <span className="text-gray-900">{data?.data?.userId?.state}, {data?.data?.userId?.country}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Email: </span>
                                            <span className="text-gray-900">{data?.data?.userId?.email}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Report Reason */}
                        <div className="bg-pink-50 border border-pink-200 rounded-lg p-6 flex justify-between">
                            <div className="w-1/2">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-600 mb-2">Report Reason</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center">
                                            <div className="w-6 h-6 bg-red-500 text-white text-xs font-bold rounded flex items-center justify-center mr-3">
                                                1
                                            </div>
                                            <span className="text-sm text-gray-900">{data?.data?.reportType}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-sm font-medium text-gray-600 mb-2">Report Message</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center">
                                            <span className="text-sm text-gray-900">{data?.data?.details}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                {
                                    data?.data?.imageUrl ? <Image style={{ width: '400px', height: '400px', objectFit: 'cover' }} src={data?.data?.imageUrl} preview={true} /> :  ''
                                }
                                
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Actions */}
                    <div className="space-y-6">
                        {/* Banned Duration */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-sm font-medium text-gray-900 mb-4">Banned Duration</h3>
                            <div className="relative">
                                <select
                                    value={selectedDuration}
                                    onChange={(e) => setSelectedDuration(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-lg bg-white text-gray-500 appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-transparent"
                                >
                                    <option value="1">1 Day</option>
                                    <option value="3">3 Days</option>
                                    <option value="7">1 Week</option>
                                    <option value="30">1 Month</option>
                                    <option value="90">3 Months</option>
                                    <option value="160">6 Months</option>
                                    <option value="365">1 year</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                            <button onClick={bannedHandler} className="w-full mt-4 bg-white text-red-500 border-2 border-red-500 py-1.5 rounded-lg font-medium hover:bg-red-50 transition-colors">
                                Banned Now
                            </button>
                        </div>

                        {/* Warning Message */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-sm font-medium text-gray-900 mb-4">Warning Message</h3>
                            <textarea
                                value={warningMessage}
                                onChange={(e) => setWarningMessage(e.target.value)}
                                placeholder="Write here..."
                                className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                            />
                            <button onClick={warninghandler} className="w-full mt-4 bg-[#C27F30] hover:bg-[#af6f25] text-white py-1.5 rounded-lg font-medium transition-colors">
                                Send Warning
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageReportView;