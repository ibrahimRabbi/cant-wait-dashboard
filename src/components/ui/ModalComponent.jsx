import { Button, Modal } from 'antd';

const ModalComponent = ({ isOpen, setIsOpen }) => {
  const handleOk = () => {
    setIsOpen(false);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };
  return (
    <Modal
      width={800}
      footer={false}
      open={isOpen}
      onCancel={handleCancel}
      onOk={handleOk}
    >
      <div className='p-6'>
        <div>
          <p className='text-xl'>Report An Issue</p>
          <p className='mt-2 text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque alias laborum soluta, ut dolore nobis quo aspernatur? Aut, sapiente est.</p>
        </div>
        <p className='text-xl mt-4'>Reported Image</p>
        <img className='h-[400px] mt-2 w-full object-cover border border-gray-300 rounded-xl' src="https://i.ibb.co.com/7dRb4cFR/download.png" alt="" />

        <div className="flex justify-center items-center mt-6 gap-3">
          <Button style={{ backgroundColor: '#C27F30', color: 'white' }}>Approve</Button>
          <Button>Decline</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ModalComponent;