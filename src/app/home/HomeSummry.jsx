import { FaRegHeart } from 'react-icons/fa';
import { FiUserPlus } from 'react-icons/fi';
import { PiCrownSimple, PiUsersLight } from 'react-icons/pi';

const HomeSummry = () => {
    return (
        <section className='grid grid-cols-4 gap-10 '>


            <div className='rounded-2xl border border-zinc-300 flex items-center justify-between gap-4 py-4 px-6'>
                <div className='flex items-center gap-2'>
                    <div className='bg-[#F9F2EA] p-4 rounded-full'>
                        <PiUsersLight className="size-7 text-[#e49e4f]" />
                    </div>
                    <p className='text-lg'>Total Users</p>
                </div>
                <p className='font-semibold text-2xl'>1422</p>
            </div>


            <div className='rounded-2xl border border-zinc-300 flex items-center justify-between gap-4 py-4 px-6'>
                <div className='flex items-center gap-2'>
                    <div className='bg-[#F9F2EA] p-4 rounded-full'>
                        <PiCrownSimple className="size-7 text-[#e49e4f]" />
                    </div>
                    <p className='text-lg'>Total Users</p>
                </div>
                <p className='font-semibold text-2xl'>1422</p>
            </div>



            <div className='rounded-2xl border border-zinc-300 flex items-center justify-between gap-4 py-4 px-6'>
                <div className='flex items-center gap-2'>
                    <div className='bg-[#4caf4f3f] p-4 rounded-full'>
                        <FiUserPlus className="size-7 text-[#4CAF50]" />
                    </div>
                    <p className='text-lg'>Total Users</p>
                </div>
                <p className='font-semibold text-2xl'>1422</p>
            </div>



            <div className='rounded-2xl border border-zinc-300 flex items-center justify-between gap-4 py-4 px-6'>
                <div className='flex items-center gap-2'>
                    <div className='bg-red-100 p-4 rounded-full'>
                        <PiUsersLight className="size-7 text-red-600" />
                    </div>
                    <p className='text-lg'>Total Users</p>
                </div>
                <p className='font-semibold text-2xl'>1422</p>
            </div>


        </section>
    );
};

export default HomeSummry;