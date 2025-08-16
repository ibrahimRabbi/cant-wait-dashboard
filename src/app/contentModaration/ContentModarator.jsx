
import { Link, Outlet, useLocation } from 'react-router';

const ContentModarator = () => {

    const currentPath = useLocation()
    return (
        <div>
            <div className='flex items-center gap-12 mt-12 text-lg'>
                <Link className={`${currentPath.pathname === '/content-modaration' ? 'text-[#C27F30] font-semibold' : '' }`} to='/content-modaration'>Image Reports</Link>
                <Link className={`${currentPath.pathname === '/content-modaration/chat-report' ? 'text-[#C27F30] font-semibold' : '' }`} to='chat-report'>Chat Reports</Link>
            </div>
            <Outlet/>
        </div>
    );
};

export default ContentModarator;