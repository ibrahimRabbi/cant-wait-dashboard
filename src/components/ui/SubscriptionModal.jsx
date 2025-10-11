import { Button, Modal } from 'antd';
import EditSubscriptionForm from '../SubscriptionForm';

const SubscriptionModal = ({ isOpen, setIsOpen, refetch }) => {
  const handleOk = () => {
    setIsOpen(false);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  return (
    <Modal
      width={700}
      footer={false}
      open={isOpen}
      onCancel={handleCancel}
      onOk={handleOk}
    >
      <EditSubscriptionForm refetch={refetch} setOpen={setIsOpen}/>
    </Modal>
  );
};

export default SubscriptionModal;