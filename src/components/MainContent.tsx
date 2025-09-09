import { Table, Button, Modal } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface Props {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  setEditingContact: React.Dispatch<React.SetStateAction<Contact | null>>;
}

function MainContent({ contacts, setContacts, setEditingContact }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const handleDelete = (record: Contact) => {
    setSelectedContact(record);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedContact) {
      setContacts((prev) => prev.filter((c) => c.id !== selectedContact.id));
    }
    setIsModalOpen(false);
  };

  const columns = [
    {
      title: "Tên liên hệ",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Contact) => (
        <>
          <Button
            icon={<EditOutlined />}
            type="primary"
            style={{ marginRight: 8 }}
            onClick={() => setEditingContact(record)}
          >
            Sửa
          </Button>
          <Button
            icon={<DeleteOutlined />}
            danger
            onClick={() => handleDelete(record)}
          >
            Xóa
          </Button>
        </>
      ),
    },
  ];

  return (
    <div className="main-content">
      <Table
        columns={columns}
        dataSource={contacts}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title="Xác nhận xóa"
        open={isModalOpen}
        onOk={confirmDelete}
        onCancel={() => setIsModalOpen(false)}
        okText="Xóa"
        cancelText="Hủy"
      >
        Bạn có chắc chắn muốn xóa liên hệ này?
      </Modal>
    </div>
  );
}

export default MainContent;
