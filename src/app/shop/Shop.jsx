import React from 'react';
import { Link, Outlet, useLocation } from 'react-router';

const Shop = () => {
       const currentPath = useLocation()
    return (
        <div>
            <div className='flex items-center gap-12 mt-4 text-lg'>
                <Link className={`${currentPath.pathname === '/shop' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='/shop'>Products</Link>
                <Link className={`${currentPath.pathname === '/shop/orders' ? 'text-[#C27F30] font-semibold underline' : '' }`} to='orders'>Orders</Link>
            </div>
            <div className='mt-16'>
                <Outlet/>
            </div>
        </div>
    );
};

export default Shop;