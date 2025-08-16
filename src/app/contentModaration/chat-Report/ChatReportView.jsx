import { Button } from 'antd';
import React, { useState } from 'react';
import ModalComponent from '../../../components/ui/ModalComponent';

const ChatReportView = () => {

    const [isOpen,setIsOpen] = useState(false)
    const handleApprove = () => {
       setIsOpen(true)
    };

    const handleDecline = () => {
        console.log('Comment declined');
    };


    return (
        <div className='grid grid-cols-2 gap-10'>
            {[1, 2, 3, 4].map(v => {
                return (
                    <div key={v} className=" bg-white border border-gray-200 rounded-lg shadow-sm p-6">
                        {/* User Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                                <img
                                    src="https://i.ibb.co.com/3Tjr2CD/IMG-20230802-132443.jpg"
                                    alt="Mariam Star"
                                    className="w-10 h-10 rounded-full mr-3"
                                />
                                <div>
                                    <h3 className="font-medium text-gray-900">Mariam Star</h3>
                                </div>
                            </div>
                            <span className="text-xs text-gray-400">1 minutes ago</span>
                        </div>

                        {/* Comment Content */}
                        <div className="mb-6">
                            <p className="text-gray-600 leading-relaxed">
                                Verem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Verem ipsum dolor sit amet, consectetur adipiscing elit. Nam, vulputate libero et velit interdum, ac aliquet odio mattis.
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <Button style={{backgroundColor:'#C27F30', color:'white'}} onClick={handleApprove}>
                                Approve
                            </Button>
                            <Button
                                onClick={handleDecline}
                                className="px-6 py-2 bg-white hover:bg-gray-50 text-gray-700 font-medium border border-gray-300 rounded-lg transition-colors"
                            >
                                Decline
                            </Button>
                        </div>
                    </div>
                )
            })}
            <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen}/>
        </div>
    );
};

export default ChatReportView;