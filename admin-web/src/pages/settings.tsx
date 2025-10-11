
import { Form, Input, Button, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const SettingsForm = () => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    console.log("Thông tin gửi đi:", values);
    message.success("Cập nhật thành công!");
    // Gửi API POST/PUT tại đây
  };

  return (
    <Form layout="vertical" form={form} onFinish={handleFinish}>
      <Form.Item
        label="Tên website"
        name="siteName"
        rules={[{ required: true, message: "Vui lòng nhập tên website" }]}
      >
        <Input placeholder="VD: IVYmoda Shop" />
      </Form.Item>

      <Form.Item label="Logo">
        <Upload
          name="logo"
          listType="picture"
          maxCount={1}
          beforeUpload={() => false} // Chặn upload auto
        >
          <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
        </Upload>
      </Form.Item>

      <Form.Item
        label="Số điện thoại"
        name="phone"
        rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
      >
        <Input placeholder="VD: 0123 456 789" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Lưu thay đổi
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SettingsForm;
