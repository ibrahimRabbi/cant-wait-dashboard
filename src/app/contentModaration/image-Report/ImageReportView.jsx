import { Button, Image } from "antd";
import { Link } from "react-router";


const ImageReportView = () => {
    return (
        <div>

            <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Image Moderation</h2>
                <p className="text-sm text-gray-700">
                    <span className="font-medium">User Name:</span> Mariam Star
                </p>
                <p className="text-sm text-gray-700">
                    <span className="font-medium">Reported By:</span> Abdur Rahman
                </p>
                <p className="text-sm text-gray-700">
                    <span className="font-medium">Report Time:</span> 11:00 AM, 25th February
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-12">

               { [1,2,3,4].map(v=>{
                return(
                    <div key={v}>
                    <Image height={400} alt='hello' src="https://i.ibb.co.com/3Tjr2CD/IMG-20230802-132443.jpg" />
                    <div className="flex justify-center items-center gap-6 mt-4">
                        <Button style={{ backgroundColor: '#C27F30', color: 'white' }}><Link to='78978677'>View Report</Link></Button>
                        <Button>Decline</Button>
                    </div>
                </div>
                )
               })}

                


            </div>
        </div>
    );
};

export default ImageReportView;