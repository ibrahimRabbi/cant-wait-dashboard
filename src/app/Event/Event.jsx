
import { Link, Outlet, useLocation } from "react-router";



const Event = () => {
 const currentPath = useLocation()

    

    return (
        <div>
            <div className='flex items-center gap-12 mt-4 text-lg'>
                <Link className={`${currentPath.pathname === '/events' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='/events'>Book events</Link>
                <Link className={`${currentPath.pathname === '/events/all-events' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='all-events'>All events</Link>
            </div>
            <div className='mt-16'>
                <Outlet/>
            </div>
        </div>
        
    );
};

export default Event;
