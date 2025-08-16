import React from 'react';
import Sidebar from '../../components/Sidebar';
import Navber from '../../components/Navber';
import { Outlet} from 'react-router';

const Layout = () => {
    // const pathname = useLocation().pathname
    return (
        <div className={`flex justify-between min-h-screen bg-[#f5f9ff]`}>
             <Sidebar />
            <div className='w-[82%]'>
                <Navber />
                <div className='py-9 pr-10'><Outlet /></div>
            </div>
        </div>
    );
};

export default Layout;