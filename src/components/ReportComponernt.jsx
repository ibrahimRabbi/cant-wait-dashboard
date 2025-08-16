import React from 'react';
import { FaEye, FaRegEnvelope } from 'react-icons/fa';
import { Link } from 'react-router';

const ReportComponernt = ({path}) => {
    const rows = Array(6).fill({
        id: 1,
        name: "Mariam Star",
        email: "mariam1@email.com",
        date: "12 June, 2021",
        items: "3 items",
        image: "https://via.placeholder.com/40", // replace with actual image
    });
    return (
        <table className="w-[95%] mx-auto mt-12 text-left border-collapse">
            <tbody>
                {rows.map((row, idx) => (
                    <tr
                        key={idx}
                        className="border-b border-gray-200 hover:bg-gray-50 transition flex items-center justify-between"
                    >
                        {/* Avatar + Name */}
                        <td className="py-4 px-2 flex items-center gap-3">
                            <img
                                src='https://i.ibb.co.com/ctw1cWj/portrait-happy-woman-with-digital-tablet-1-removebg-preview.png'
                                alt={row.name}
                                className="w-10 h-10 rounded-full ring-1 ring-blue-300 object-cover"
                            />
                            <span className="font-medium text-gray-800">{row.name}</span>
                        </td>

                        {/* Email */}
                        <td className="py-4 px-2 flex items-center gap-2 text-gray-500">
                            <FaRegEnvelope className="text-gray-400" />
                            <span>{row.email}</span>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-2 text-gray-500">{row.date}</td>

                        {/* Items */}
                        <td className="py-4 px-2 text-gray-500">{row.items}</td>

                        {/* Eye icon */}
                        <td className=" text-gray-400 cursor-pointer hover:text-gray-600">
                           <Link to={path}> <FaEye  className="size-5"/></Link>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ReportComponernt;