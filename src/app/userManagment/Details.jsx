import { Checkbox } from "antd";
import ModalComponent from "../../components/ui/ModalComponent";
import Swal from "sweetalert2";


const userProfile = {
    name: "Sarah Ali",
    email: "example@gmail.com",
    phoneNumber: "+1 (232)123-234",
    gender: "Female",
    age: 25,
    denomination: "Islam",
    ethnicity: "Mixed Race",
    location: "Munich, Bavaria, Germany, Europe",
    education: "Graduate, from USA University",
    occupation: "Farming",
    maritalStatus: "Single",
    kids: "No",
    interests: ["Travel", "Cinema", "Religious", "Cars"],
    premiumStatus: false,
    description:
        "Find your perfect match with our dating app! Connect, chat, and build meaningful relationships with like-minded people. Swipe, match, and start your love story today! Find your perfect match with our dating app! Connect, chat, and build meaningful relationships with like-minded people. Swipe, match, and start your love story today!",
    activityLog: [
        { date: "Today at 2:34 PM", activity: "Updated Profile Photo" },
        { date: "Yesterday at 2:34 PM", activity: "Changed Location to New York City" },
        { date: "3 Days ago", activity: "Update Interest" },
    ],
    profileImage: "https://i.ibb.co.com/Q3JFV7P6/Frame-43.png",
    proofOfIdentity: [
        "https://i.ibb.co.com/x8qZpn46/Frame-1984077831.png",
        "https://i.ibb.co.com/x8qZpn46/Frame-1984077831.png",
    ],
};

export default function ProfileVerificationPage() {

    // const [isOpen,setIsOpen] = useState(false)
    const onChange = e => {
        console.log(`checked = ${e.target.checked}`);
    };

    const approvedHandler = () => {
        Swal.fire({
            title: "Remove User",
            text: "Are you sure to want remove this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Deleted!",
                    text: "Your file has been deleted.",
                    icon: "success"
                });
            }
        });
    }







    return (
        <div className="flex gap-6 mt-8">
            {/* Left Section - Profile */}
            <div className="w-[50%] p-4">
                <img
                    src={userProfile.profileImage}
                    alt={userProfile.name}
                    className="rounded-lg w-full"
                />
                <h2 className="mt-4 text-lg font-semibold">{userProfile.name}</h2>

                {/* Description */}
                <p className="text-gray-600 text-sm mt-2">{userProfile.description}</p>

                {/* Activity Log */}
                <div className="mt-4">
                    <h3 className="font-semibold">Activity Log</h3>
                    <ul className="mt-2 space-y-1 text-sm">
                        {userProfile.activityLog.map((log, i) => (
                            <li key={i}>
                                <span className="text-blue-600">{log.date}</span> — {log.activity}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Right Section - Info & Verification */}
            <div className="w-[50%] p-4">
                <div className="grid grid-cols-2 gap-4">
                    {/* User Details */}
                    <div className="space-y-4">
                        {Object.entries({
                            Name: userProfile.name,
                            Email: userProfile.email,
                            "Phone Number": userProfile.phoneNumber,
                            Gender: userProfile.gender,
                            Age: userProfile.age,
                            Denomination: userProfile.denomination,
                            Ethnicity: userProfile.ethnicity,
                            Location: userProfile.location,
                            Education: userProfile.education,
                            Occupation: userProfile.occupation,
                            "Marital Status": userProfile.maritalStatus,
                            Kids: userProfile.kids,
                        }).map(([label, value]) => (
                            <div key={label} className="text-sm">
                                <p className="font-semibold text-base">{label}: </p>
                                <p className="text-base text-[#8b8a8a]">{value}</p>
                            </div>
                        ))}

                        {/* Interests */}
                        <div className="mt-3">
                            <p className="font-semibold">Interest: </p>
                            {userProfile.interests.map((interest, i) => (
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
                            {userProfile.proofOfIdentity.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt={`Proof ${i + 1}`}
                                    width={486}
                                    height={304}
                                    className="rounded-lg border"
                                />
                            ))}
                        </div>
                        <Checkbox style={{ marginTop: '16px' }} onChange={onChange}>Remove info after verification done</Checkbox>
                        <div className="mt-6 flex gap-4">
                            <button onClick={() => approvedHandler(true)} className="bg-[#C27F30] text-white px-8 py-2 rounded hover:bg-[#a3661f]">
                                Approve
                            </button>
                            <button className="border px-8 py-2 rounded hover:bg-gray-100">
                                Decline
                            </button>
                        </div>
                    </div>
                </div>
                {/* <ModalComponent isOpen={isOpen} setIsOpen={setIsOpen} /> */}
            </div>
        </div>
    );
}
