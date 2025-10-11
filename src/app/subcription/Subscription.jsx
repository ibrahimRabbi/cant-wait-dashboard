import { useState } from "react";
import { Button, Table } from "antd";
import SubscriptionModal from "../../components/ui/SubscriptionModal";
import { useDeleteSubscriptionMutation, useGetAllSubcriptionQuery } from "../../redux/features/subscription/subscriptionApi";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { LuTrash2 } from "react-icons/lu";






const Subscription = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { data, refetch } = useGetAllSubcriptionQuery()
    const [deleting] = useDeleteSubscriptionMutation()

    const deletehandler = async (id) => {
        try {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    const deleted = await deleting(id).unwrap()
                    if (deleted.status === 200) {
                        refetch()
                        toast.success(deleted?.message || 'subscription deleted')
                    }
                }
            });

        } catch (err) {
            toast.error(err?.data?.message || 'faild to delete subscription')
        }
    }


    const columns = [
        {
            title: 'Sl. no',
            dataIndex: 'slNo',
            render: (_, __, index) => index + 1,
        },
        {
            title: 'Plan Type',
            dataIndex: 'planType',
            key: 'planType',
        },
        {
            title: 'Subscription Fee',
            dataIndex: 'price',
            key: 'price',
            render: (text) => `$${text}`,
        },
        {
            title: 'Validity',
            dataIndex: 'durationType',
            render: (text) => `${text}`,
        },
        {
            title: 'Action',
            key: 'action',
            width: 100,
            render: (_, record) => (
                <button onClick={() => deletehandler(record?._id)}><LuTrash2 className='size-5 text-red-500 cursor-pointer' /></button>
            ),
        },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-5 mt-5">
                <p className="text-xl">All Subscription</p>
                <Button onClick={() => setIsOpen(true)} style={{ backgroundColor: '#C27F30', color: 'white' }}>Create Subscription</Button>
            </div>
            <Table
                columns={columns}
                dataSource={data?.data}
                pagination={false}
                size="middle"
                style={{
                    backgroundColor: 'white'
                }}
                rowClassName={() => 'subscription-row'}
            />

            <SubscriptionModal refetch={refetch} isOpen={isOpen} setIsOpen={setIsOpen} />
        </div>
    );
};

export default Subscription;