
import { FaEye, FaRegEnvelope } from 'react-icons/fa';
import { Link } from 'react-router';
import { useGetReportQuery } from '../../../redux/features/imageReport/imageReportApi';
import moment from 'moment';
import { useEffect } from 'react';
import { Empty } from 'antd';

const ImageReport = () => {
    const { data, isLoading, refetch } = useGetReportQuery({})


    useEffect(() => {
        refetch()
    }, [refetch])


    if (isLoading) {
        return ''
    }
    return (
        <div>
            {
                data?.data?.length > 0 ? <table className="w-[95%] mx-auto mt-12 text-left border-collapse">
            <tbody>
                {data?.data?.map((row, idx) => (
                    <tr
                        key={idx}
                        className="border-b border-gray-200 hover:bg-gray-50 transition flex items-center justify-between"
                    >
                        {/* Avatar + Name */}
                        <td className="py-4 px-2 flex items-center gap-3">
                            <img
                                src={row?.userId?.profile}
                                alt={row?.userId?.name}
                                className="w-10 h-10 rounded-full ring-1 ring-blue-300 object-cover"
                            />
                            <span className="font-medium text-gray-800">{row?.userId?.name}</span>
                        </td>

                        {/* Email */}
                        <td className="py-4 px-2 flex items-center gap-2 text-gray-500">
                            <FaRegEnvelope className="text-gray-400" />
                            <span>{row?.userId?.email}</span>
                        </td>

                        {/* Date */}
                        <td className="py-4 px-2 text-gray-500">{moment(row?.createdAt).format("MMM Do YY")}</td>



                        {/* Eye icon */}
                        <td className=" text-gray-400 cursor-pointer hover:text-gray-600">
                            <Link to={`/content-modaration/image-report/${row?._id}`}> <FaEye className="size-5" /></Link>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>: <div className='mt-8 w-full min-h-[70vh] bg-white rounded-xl shadow-lg flex items-center justify-center'><Empty /></div>
            }
        </div>
    );
};

export default ImageReport;