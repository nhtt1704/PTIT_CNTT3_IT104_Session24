import { Form, Input, Button, message } from "antd";
import { useState } from "react";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface Props {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  editingContact: Contact | null;
  setEditingContact: React.Dispatch<React.SetStateAction<Contact | null>>;
}

function ContactForm({ contacts, setContacts, editingContact, setEditingContact }: Props) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values: { name: string; phone: string }) => {
    setLoading(true);
    setTimeout(() => {
      const duplicate = contacts.some(
        (c) => c.phone === values.phone && c.id !== editingContact?.id
      );
      if (duplicate) {
        message.error("Số điện thoại đã tồn tại!");
        setLoading(false);
        return;
      }

      if (editingContact) {
        setContacts((prev) =>
          prev.map((c) =>
            c.id === editingContact.id ? { ...c, ...values } : c
          )
        );
        message.success("Cập nhật liên hệ thành công!");
        setEditingContact(null);
      } else {
        const newContact = {
          id: Date.now(),
          ...values,
        };
        setContacts((prev) => [...prev, newContact]);
        message.success("Thêm liên hệ thành công!");
      }

      form.resetFields();
      setLoading(false);
    }, 500);
  };

  if (editingContact && !form.getFieldValue("name")) {
    form.setFieldsValue(editingContact);
  }

  return (
    <div className="form-container">
      <Form
        form={form}
        layout="inline"
        onFinish={handleSubmit}
        style={{ marginBottom: 20 }}
      >
        <Form.Item
          name="name"
          rules={[{ required: true, message: "Tên liên hệ không được để trống" }]}
        >
          <Input placeholder="Tên liên hệ" />
        </Form.Item>
        <Form.Item
          name="phone"
          rules={[{ required: true, message: "Số điện thoại không được để trống" }]}
        >
          <Input placeholder="Số điện thoại" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            {editingContact ? "Cập nhật" : "Thêm"}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default ContactForm;
