import { Button, Checkbox } from "antd";
import ModalComponent from "../../components/ui/ModalComponent";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router";
import { useChangeStatusMutation, useDeletedUserMutation, useGetAllUserQuery, useGetSingleUserQuery } from "../../redux/features/user/userApi";
 



export default function ProfileVerificationPage() {

    // const [isOpen,setIsOpen] = useState(false)
    const { id } = useParams()
    const { data, isLoading } = useGetSingleUserQuery(id)
    const [deleted] = useDeletedUserMutation()
    const [change] = useChangeStatusMutation()
    const {refetch} = useGetAllUserQuery()
    const navigate = useNavigate()





    // const onChange = e => {
    //     console.log(`checked = ${e.target.checked}`);
    // };


    if (isLoading) {
        return <h1>Loading...</h1>
    }

    const approvedHandler = () => {
        Swal.fire({
            title: "Approve User",
            text: "Would you like to Approve this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Approve!"
        }).then( async (result) => {
            if (result.isConfirmed) {
                const deleting = await change({id:id, data:{status:'approved'}}).unwrap()
                if (deleting.status === 200) {
                     Swal.fire({
                    title: "Approved",
                    text: "this user Has been Approved Successfully",
                    icon: "success"
                });
                    refetch()
                    navigate('/')
                }
               
            }
        });
    }


    const removeUserHandler = async () => {
        Swal.fire({
            title: "Remove User",
            text: "Are you sure to want remove this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const deleting = await deleted(id).unwrap()
                if (deleting.status === 200) {
                    Swal.fire({
                        title: "Deleted!",
                        text: "this user has been deleted.",
                        icon: "success"
                    });
                    refetch()
                    navigate('/')
                }
            }
        });
    }

    const cencelHandler = ()=>{
        navigate('/')
    }





    return (
        <div className="flex gap-6 mt-8">
            {/* Left Section - Profile */}
            <div className="w-[50%] p-4">
                <img
                    src={data?.data?.profile}
                    alt={data?.data?.name}
                    className="rounded-lg w-full"
                />
                <h2 className="mt-4 text-lg font-semibold">{data?.data?.name}</h2>

                {/* Description */}
                <p className="text-gray-600 text-sm mt-2">{data?.data?.bio}</p>

                {/* Activity Log */}
                {/* <div className="mt-4">
                    <h3 className="font-semibold">Activity Log</h3>
                    <ul className="mt-2 space-y-1 text-sm">
                        {userProfile.activityLog.map((log, i) => (
                            <li key={i}>
                                <span className="text-blue-600">{log.date}</span> — {log.activity}
                            </li>
                        ))}
                    </ul>
                </div> */}
            </div>

            {/* Right Section - Info & Verification */}
            <div className="w-[50%] p-4">
                <div className="grid grid-cols-2 gap-4">
                    {/* User Details */}
                    <div className="space-y-4">
                        {Object.entries({
                            Name: data?.data?.name,
                            Email: data?.data?.email,
                            Gender: data?.data?.gender,
                            Age: data?.data?.age,
                            Denomination: data?.data?.denomination,
                            Ethnicity: data?.data?.ethnicity,
                            Location: data?.data?.country,
                            Education: data?.data?.education,
                            Occupation: data?.data?.occupation,
                            "Marital Status": data?.data?.marital_status,
                            Kids: data?.data?.children,
                        }).map(([label, value]) => (
                            <div key={label} className="text-sm">
                                <p className="font-semibold text-base">{label}: </p>
                                <p className="text-base text-[#8b8a8a]">{value}</p>
                            </div>
                        ))}

                        {/* Interests */}
                        <div className="mt-3">
                            <p className="font-semibold">Interest: </p>
                            {data?.data?.hobby?.map((interest, i) => (
                                <span
                                    key={i}
                                    className="inline-block rounded-2xl bg-gray-200 px-2 py-1 text-xs mr-2"
                                >
                                    {interest}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Proof of Identity */}
                    <div>
                        <h3 className="text-xl font-semibold">Proof Of Identity</h3>
                        <div className="mt-2 space-y-3">
                            {/* {data?.data?.document.map((img, i) => ( */}
                            <img
                                // key={i}
                                src={data?.data?.document}
                                // alt={`Proof ${i + 1}`}
                                width={486}
                                height={304}
                                className="rounded-lg border"
                            />
                            {/* ))} */}
                        </div>
                        <div>
                            {
                                data?.data?.status === 'pending' ? <div>
                                    {/* <Checkbox style={{ marginTop: '16px' }} onChange={onChange}>Remove info after verification done</Checkbox> */}
                                    <div className="mt-6 flex gap-4">
                                        <button onClick={approvedHandler} className="bg-[#C27F30] cursor-pointer text-white px-8 py-2 rounded hover:bg-[#a3661f]">
                                            Approve
                                        </button>
                                        <button onClick={cencelHandler} className="border px-8 py-2 cursor-pointer rounded hover:bg-gray-100">
                                            Cencel
                                        </button>
                                    </div>
                                </div> : <Button onClick={removeUserHandler} style={{ backgroundColor: 'red', color: 'white', marginTop: '15px' }}>Remove User</Button>
                            }
                        </div>
                    </div>
                </div>
                {/* <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen} /> */}
            </div>
        </div>
    );
}
