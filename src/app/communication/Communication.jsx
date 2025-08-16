
import { Link, Outlet, useLocation } from 'react-router';

const Communication = () => {
     const currentPath = useLocation()
    return (
        <div>
            <div className='flex items-center gap-12 mt-4 text-lg'>
                <Link className={`${currentPath.pathname === '/communication' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='/communication'>Announcement</Link>
                <Link className={`${currentPath.pathname === '/communication/chats' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='chats'>Chats</Link>
            </div>
            <div className='mt-16'>
                <Outlet/>
            </div>
        </div>
    );
};

export default Communication;