 import { Input } from 'antd';
import { useState } from 'react';
import { RxCross2 } from "react-icons/rx";

const ColorPrefarence = ({ colors, setColors }) => {
    const [specific, setspecific] = useState('');

    const addSpacifichandler = () => {
        setColors((prev) => [...prev, specific]);
        setspecific('');
    };

    const deleteSpacific = (value) => {
        const deleteData = colors.filter((v) => value !== v);
        setColors(deleteData);
    };

    return (
        <div className=''>
            <div className='relative'>
                <Input
                    value={specific}
                    onChange={(e) => setspecific(e.target.value)}
                    style={{ position: 'absolute', top: '-8px', padding:'8px'}}
                    placeholder="Specifications"
                />
                <div
                    onClick={addSpacifichandler}
                    className={`absolute right-2 ${specific === '' ? 'btn-disabled text-slate-400' : 'visible cursor-pointer'
                        } text-green-600 font-semibold`}
                >
                    Add
                </div>
            </div>
            <div className='pt-10 flex items-center gap-2 mt-2 flex-wrap'>
                {colors.map((v, index) => (
                    <div
                        key={index + 1}
                        className='bg-gray-100 text-black space-x-3 border border-gray-200 p-1.5 rounded-md flex items-center justify-between'
                    >
                        <p>{v}</p>
                        <RxCross2 onClick={() => deleteSpacific(v)} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ColorPrefarence;