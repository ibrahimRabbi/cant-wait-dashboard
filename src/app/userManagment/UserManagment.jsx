import { useLocation} from 'react-router';
import HomeSummry from '../home/HomeSummry';
import { Link, Outlet } from 'react-router';





const UserManagment = () => {

    
    const currentPath = useLocation()
    
    return (
        <div>
            <HomeSummry />
            <div className='flex items-center gap-12 mt-12 text-lg'>
                <Link className={`${currentPath.pathname === '/user-managment' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='/user-managment'>registerd</Link>
                <Link className={`${currentPath.pathname === '/user-managment/pending-user' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='pending-user'>unregisterd</Link>
                <Link className={`${currentPath.pathname === '/user-managment/banned-user' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='banned-user'>Banned user</Link>
            </div>
            <Outlet/>
        </div>
    );
};

export default UserManagment;