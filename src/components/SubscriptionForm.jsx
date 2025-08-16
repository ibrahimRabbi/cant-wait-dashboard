import React, { useState } from 'react';
import { Input, Select, Button, Card, Typography, Row, Col, Divider, InputNumber } from 'antd';
import { PlusOutlined, CloseOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;

export default function EditSubscriptionForm() {
  const [benefits, setBenefits] = useState([1]);
  const [formData, setFormData] = useState({
    subscriptionName: 'VIP',
    validity: 'Unlimited',
    endDate: '3 Months after buying',
    fee: 100
  });

  const addBenefit = () => {
    setBenefits([...benefits, benefits+1]);
  };

  const removeBenefit = (index) => {
    const newBenefits = benefits.filter((_, i) => i !== index);
    setBenefits(newBenefits);
  };

  const updateBenefit = (index, value) => {
    const newBenefits = [...benefits];
    newBenefits[index] = value;
    setBenefits(newBenefits);
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleDelete = () => {
    console.log('Delete subscription');
  };

  const handleApprove = () => {
    console.log('Approved with data:', { ...formData, benefits });
  };

  return (
    <div>
      
        <Title level={4} style={{ marginBottom: 24, color: '#666', fontWeight: 500 }}>
          Edit Subscription
        </Title>

        <div style={{ marginBottom: 16 }}>
          <label style={{ 
            display: 'block', 
            marginBottom: 8, 
            color: '#262626',
            fontSize: 14,
            fontWeight: 500
          }}>
            Subscription Name
          </label>
          <Input
            value={formData.subscriptionName}
            onChange={(e) => handleInputChange('subscriptionName', e.target.value)}
            placeholder="Enter subscription name"
            style={{ height: 40 }}
          />
        </div>

        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={12}>
            <label style={{ 
              display: 'block', 
              marginBottom: 8, 
              color: '#262626',
              fontSize: 14,
              fontWeight: 500
            }}>
              Validity
            </label>
            <Select
              value={formData.validity}
              onChange={(value) => handleInputChange('validity', value)}
              placeholder="Select validity"
              style={{ width: '100%', height: 40 }}
            >
              <Option value="Unlimited">Unlimited</Option>
              <Option value="1 Month">1 Month</Option>
              <Option value="3 Months">3 Months</Option>
              <Option value="6 Months">6 Months</Option>
              <Option value="1 Year">1 Year</Option>
            </Select>
          </Col>
          <Col span={12}>
            <label style={{ 
              display: 'block', 
              marginBottom: 8, 
              color: '#262626',
              fontSize: 14,
              fontWeight: 500
            }}>
              End Date
            </label>
            <Input
              value={formData.endDate}
              onChange={(e) => handleInputChange('endDate', e.target.value)}
              placeholder="Enter end date"
              style={{ height: 40 }}
            />
          </Col>
        </Row>

        <div style={{ marginBottom: 16 }}>
          <label style={{ 
            display: 'block', 
            marginBottom: 8, 
            color: '#262626',
            fontSize: 14,
            fontWeight: 500
          }}>
            Fee
          </label>
          <InputNumber
            value={formData.fee}
            onChange={(value) => handleInputChange('fee', value || 0)}
            placeholder="Enter fee amount"
            min={0}
            style={{ width: '100%', height: 40 }}
            formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={value => value.replace(/\$\s?|(,*)/g, '')}
          />
        </div>

        <Divider style={{ margin: '24px 0' }} />

        <div style={{ marginBottom: 24 }}>
          <Title level={5} style={{ marginBottom: 16, color: '#666', fontWeight: 500 }}>
            Add Benefits
          </Title>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {benefits.map((benefit, index) => (
              <div key={index} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Input
                 
                  onChange={(e) => updateBenefit(index, e.target.value)}
                  placeholder="Enter benefit"
                  style={{ flex: 1, height: 40 }}
                />
                <Button
                  type="text"
                  danger
                  icon={<CloseOutlined />}
                  onClick={() => removeBenefit(index)}
                  style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 32,
                    height: 32,
                    padding: 0
                  }}
                />
              </div>
            ))}
            
            <Button
              type="dashed"
              onClick={addBenefit}
              icon={<PlusOutlined />}
              style={{ 
                width: '100%', 
                height: 40,
                marginTop: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              Add Benefit
            </Button>
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: 12, 
          paddingTop: 16
        }}>
          <Button
            size="large"
            onClick={handleDelete}
            style={{ 
              minWidth: 120,
              height: 40,
              borderRadius: 6,
              fontWeight: 500
            }}
          >
           Cancel
          </Button>
          <Button
            type="primary"
            size="large"
            onClick={handleApprove}
            style={{ 
              minWidth: 120,
              height: 40,
              borderRadius: 6,
              backgroundColor: '#C27F30',
              borderColor: '#d4a574',
              fontWeight: 500
            }}
          >
            Create
          </Button>
        </div>
    </div>
  );
}