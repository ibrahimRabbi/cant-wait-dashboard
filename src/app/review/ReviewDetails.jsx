import { Link, useNavigate, useParams } from 'react-router';
import { useDeleteReviewMutation, useSingleReviewQuery, useUpdateReviewMutation } from '../../redux/features/review/reviewApi';
import { Button, Rate } from 'antd';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';

const ReviewDetails = () => {
    const { id } = useParams();
    const { data, isLoading } = useSingleReviewQuery(id)
    const [updateReview] = useUpdateReviewMutation()
    const [deleting] = useDeleteReviewMutation()
    const navigate = useNavigate();

    const approverhandler = async () => {
        try {
            Swal.fire({
                title: "Are you sure?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Approve it!"
            }).then(async (result) => {
                if (result.isConfirmed) {

                    const updated = await updateReview({ id: id, data: { isApproved: true } }).unwrap()
                    if (updated.status === 200) {
                        console.log(updated)
                        toast.success(updated?.message || 'product deleted')
                        navigate('/reviews')
                    }
                }
            });

        } catch (err) {
            toast.error(err?.data?.message || 'faild to delete product')
        }
    }

    const deletehandler = async () => {
        try {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then(async (result) => {
                if (result.isConfirmed) {
                    const deleted = await deleting(id).unwrap()
                    if (deleted.status === 200) {
                        navigate('/reviews')
                        toast.success(deleted?.message || 'product deleted')
                    }
                }
            });

        } catch (err) {
            toast.error(err?.data?.message || 'faild to delete product')
        }
    }


    if (isLoading) {
        return <p>Loading...</p>
    }

    return (
        <div className='px-8 py-4 w-1/2 bg-white rounded-lg shadow-md'>
            <div>
                <h2 className='text-xl font-semibold mb-4'>Review Details</h2>
                <div className='flex items-center gap-2 my-5'>
                    <img className='w-12 h-12 rounded-full object-cover' src={data?.data?.userId?.profile} alt={data?.data?.userId?.name} />
                    <div>
                        <p className='text-sm font-medium'>{data?.data?.userId?.name}</p>
                        <p className='text-gray-600 text-sm'>{data?.data?.userId?.email}</p>
                    </div>
                </div>
            </div>
            <p>{data?.data?.message}</p>
            <p className='flex gap-1 items-center text-lg mt-5'><Rate allowHalf defaultValue={data?.data?.rating} /></p>
            <div className='mt-5 flex items-center justify-end gap-3'>
                <Link to='/reviews'><Button>Back to Reviews</Button></Link>
                {
                    data?.data?.isApproved ? <Button onClick={deletehandler}>Delete</Button> : <Button onClick={approverhandler} type="primary" style={{ backgroundColor: '#C27F30' }}>approved</Button>
                }
            </div>
        </div>
    );
};

export default ReviewDetails;