import { Typography } from "antd";
import { BookOutlined } from "@ant-design/icons";

function Header() {
  return (
    <div className="header">
      <BookOutlined style={{ fontSize: "24px", marginRight: "8px" }} />
      <Typography.Title level={3} style={{ margin: 0 }}>
        Quản Lý Liên Hệ
      </Typography.Title>
    </div>
  );
}

export default Header;
