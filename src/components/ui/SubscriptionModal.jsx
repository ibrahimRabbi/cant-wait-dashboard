import { Button, Modal } from 'antd';
import EditSubscriptionForm from '../SubscriptionForm';

const SubscriptionModal = ({ isOpen, setIsOpen }) => {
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
      <EditSubscriptionForm/>
    </Modal>
  );
};

export default SubscriptionModal;