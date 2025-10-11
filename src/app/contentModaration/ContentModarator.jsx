
import { Link, Outlet } from 'react-router';

const ContentModarator = () => {

    
    return (
        <div>
            <div className='flex items-center gap-12 mt-12 text-lg'>
                <div className={`text-[#C27F30]`}>Image & Profile Reports</div>
            </div>
            <Outlet/>
        </div>
    );
};

export default ContentModarator;