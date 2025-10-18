import ArrowLeftOutlined from "@ant-design/icons/ArrowLeftOutlined";
import { Space, Typography, Image } from "antd";
import logo from "../../../assets/logo.svg";
import type { HeaderContent } from "../types";

function AuthHeader({ header: { title, subtitle, back } }: HeaderContent) {
  const { Title, Text } = Typography;

  return (
    <div className="auth__header">
      <Space className="auth__logo-block">
        {back && (
          <ArrowLeftOutlined onClick={back.action} className="auth__back" />
        )}
        <Image src={logo} width={24} height={24} />
        <Text strong className="auth__logo-text">
          Company
        </Text>
      </Space>
      <Title level={3} className="auth__title">
        {title}
      </Title>
      {subtitle && <Text className="auth__subtitle">{subtitle}</Text>}
    </div>
  );
}

export default AuthHeader;
