 import { Link, Outlet, useLocation } from 'react-router';

const SubscriptionLayout = () => {
     const currentPath = useLocation()
    return (
       <div>
            <div className='flex items-center gap-12 mt-4 text-lg'>
                <Link className={`${currentPath.pathname === '/subscription' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='/subscription'>All Subscriber</Link>
                <Link className={`${currentPath.pathname === '/subscription/available-subscription' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='available-subscription'>Subscription</Link>
            </div>
            <div className='mt-16'>
                <Outlet/>
            </div>
        </div>
    );
};

export default SubscriptionLayout;