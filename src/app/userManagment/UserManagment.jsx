import { useLocation} from 'react-router';
import HomeSummry from '../home/HomeSummry';
import { Link, Outlet } from 'react-router';





const UserManagment = () => {

    
    const currentPath = useLocation()
    
    return (
        <div>
            <HomeSummry />
            <div className='flex items-center gap-12 mt-12 text-lg'>
                <Link className={`${currentPath.pathname === '/user-managment' ? 'text-[#C27F30] font-semibold' : '' }`} to='/user-managment'>registerd</Link>
                <Link className={`${currentPath.pathname === '/user-managment/pending-user' ? 'text-[#C27F30] font-semibold' : '' }`} to='pending-user'>unregisterd</Link>
            </div>
            <Outlet/>
        </div>
    );
};

export default UserManagment;