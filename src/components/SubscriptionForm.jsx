import React, { useState } from "react";
import {
  Input,
  Select,
  Button,
  Typography,
  Row,
  Col,
  Divider,
  InputNumber,
  Form,
  message,
} from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";
import { useCreateSubscriptionMutation } from "../redux/features/subscription/subscriptionApi";

const { Title } = Typography;
const { Option } = Select;

export default function EditSubscriptionForm({setOpen,refetch}) {
  const [form] = Form.useForm();
  const [benefits, setBenefits] = useState([""]);
  const [createSubscription] = useCreateSubscriptionMutation();

  const addBenefit = () => setBenefits([...benefits, ""]);

  const removeBenefit = (index) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const updateBenefit = (index, value) => {
    const newBenefits = [...benefits];
    newBenefits[index] = value;
    setBenefits(newBenefits);
  };

  const handleFinish = async (values) => {
    const payload = { ...values, benefits };
    console.log("Submitted:", payload);

    try {
      await createSubscription(payload).unwrap();
      message.success("Subscription created successfully!");
      form.resetFields();
      setBenefits([""]);
      refetch();
      setOpen(false);
    } catch (err) {
      message.error(err?.data?.message || "Failed to create subscription.");
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={{
        subscriptionName: "VIP",
        validity: "Unlimited",
        endDate: "3 Months after buying",
        fee: 100,
      }}
      onFinish={handleFinish}
    >
      <Title level={4} style={{ marginBottom: 24, color: "#666", fontWeight: 500 }}>
        Edit Subscription
      </Title>

      {/* Subscription Name */}
      <Form.Item
        label="Subscription Type"
        name="planType"
        rules={[{ required: true, message: "Please select subscription Type" }]}
      >
         <Select placeholder="Select Plan Type" style={{ width: "100%", height: 40 }}>
          <Option value='premium'>Premium</Option>
          <Option value="standard">Standard</Option>
          <Option value="trial">Free-Trial</Option>
        </Select>
      </Form.Item>


      <Form.Item
        label="Duration Type"
        name="durationType"
        rules={[{ required: true, message: "Please select duration type" }]}
      >
        <Select placeholder="Select validity" style={{ width: "100%", height: 40 }}>
          <Option value='monthly'>Monthly</Option>
          <Option value="weekly">Weekly</Option>
          <Option value="yearly">Yearly</Option>
        </Select>
      </Form.Item>


      {/* Fee */}
      <Form.Item
        label="Price"
        name="price"
        rules={[{ required: true, message: "Please enter Price amount" }]}
      >
        <InputNumber
          min={0}
          style={{ width: "100%", height: 40 }}
          formatter={(value) =>
            `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
          }
          parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
          placeholder="Enter fee amount"
        />
      </Form.Item>

      <Divider style={{ margin: "24px 0" }} />

      {/* Benefits */}
      <Title level={5} style={{ marginBottom: 16, color: "#666", fontWeight: 500 }}>
        Add Benefits
      </Title>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {benefits.map((benefit, index) => (
          <div
            key={index}
            style={{ display: "flex", gap: 8, alignItems: "center" }}
          >
            <Input
              value={benefit}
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 32,
                height: 32,
                padding: 0,
              }}
            />
          </div>
        ))}

        <Button
          type="dashed"
          onClick={addBenefit}
          icon={<PlusOutlined />}
          style={{
            width: "100%",
            height: 40,
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Add Benefit
        </Button>
      </div>

      {/* Actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          paddingTop: 16,
        }}
      >
        <Button
          size="large"
          htmlType="button"
          onClick={() => form.resetFields()}
          style={{
            minWidth: 120,
            height: 40,
            borderRadius: 6,
            fontWeight: 500,
          }}
        >
          Cancel
        </Button>
        <Button
          type="primary"
          size="large"
          htmlType="submit"
          style={{
            minWidth: 120,
            height: 40,
            borderRadius: 6,
            backgroundColor: "#C27F30",
            borderColor: "#d4a574",
            fontWeight: 500,
          }}
        >
          Create
        </Button>
      </div>
    </Form>
  );
}
