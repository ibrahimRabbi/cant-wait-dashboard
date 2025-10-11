import React from 'react';
import logo from '../../public/Logo.png'
import { FaTachometerAlt, FaUsers, FaRegIdBadge, FaShoppingCart, FaCalendarAlt, FaComments, FaCog, FaSignOutAlt } from "react-icons/fa";
import { MdOutlineContentPaste, MdSpaceDashboard } from "react-icons/md";
import { Link, useLocation, useNavigate } from 'react-router';
import { UserStar } from 'lucide-react';
import Cookies from "js-cookie";

const menuItems = [
    { label: "Dashboard", icon: <MdSpaceDashboard />, path: '/' },
    { label: "User Management", icon: <FaUsers />, path: '/user-managment' },
    { label: "Content Moderation", icon: <MdOutlineContentPaste />, path: '/content-modaration' },
    { label: "Subscription", icon: <FaRegIdBadge />, path: '/subscription' },
    { label: "Shop", icon: <FaShoppingCart />, path: '/shop' },
    { label: "Event", icon: <FaCalendarAlt />, path: '/events' },
    { label: "Review", icon: <UserStar />, path: '/reviews' },
    // { label: "Communication", icon: <FaComments />, path:'/communication' },
    { label: "Settings", icon: <FaCog />, path: '/settings' },
];

const Sidebar = () => {
    const currentPath = useLocation().pathname;
    const navigate = useNavigate()

    // Method 1: Exact match function
    const isActiveRoute = (itemPath) => {
        if (itemPath === '/') {
            return currentPath === '/';
        }
        return currentPath.startsWith(itemPath);
    };

    const logOutHandler = () => {
        Cookies.remove('adminToken')
       navigate('/log-in')
    }

    return (
        <aside className='w-[300px] bg-[#F9F2EA] flex flex-col'>
            <ul className='h-full flex flex-col'>

                <li><img className='block mx-auto pt-6' src={logo} alt="" width={120} /></li>

                {/* Menu Items */}
                <li className='mt-12 px-8 space-y-8 flex-1'>
                    <ul className='space-y-8'>
                        {menuItems.map((item, idx) => (
                            <li
                                key={idx}
                                className={`text-[#555555] p-2 rounded-lg text-lg font-medium duration-150 hover:text-white hover:bg-[#C27F30] 
              ${isActiveRoute(item.path) ? 'bg-[#C27F30] text-white' : ''}`}
                            >
                                <Link className='flex items-center gap-2' to={item.path}>
                                    <span className='text-[20px]'>{item.icon}</span>
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </li>

                {/* Logout Button */}
                <li onClick={logOutHandler} className='px-8 pb-8 cursor-pointer flex items-center gap-2 text-red-600 text-lg font-medium'>
                   
                        <FaSignOutAlt className="text-[20px]" />
                        <span className="text-sm font-medium">Logout</span>
                   
                </li>

            </ul>
        </aside>

    );
};

export default Sidebar;