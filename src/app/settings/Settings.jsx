import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router";

const Settings = () => {
    const menuItems = [
        { title: "Personal Information", href: "personal-info" },
        { title: "Change Password", href: "update-password" },
        { title: "Privacy Policy", href: "privacy" },
        { title: "Terms and Condition", href: "term" },
        { title: "About Us", href: "about" },
    ];

    return (
        <div className=" bg-white min-h-screen rounded-xl">
            <div className="w-[70%] space-y-5 p-10">
                {menuItems.map((item, index) => (
                    <Link
                        to={item.href}
                        className="mr-8 text-[#193664] px-2 py-1 rounded cursor-pointer"
                    >
                        <div
                            key={index}
                            className="cursor-pointer flex justify-between bg-[#f7f7f7] rounded items-center w-full h-[55px] px-4 duration-100 hover:border hover:border-[#c0bfbf]"
                        >
                            <p className="text-[16px] font-medium">{item.title}</p>
                            <IoIosArrowForward />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Settings;
