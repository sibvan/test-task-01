import { Form, Input, Button, Typography } from "antd";
import type { FormType } from "../types";
import LoadingOutlined from "@ant-design/icons/LoadingOutlined";

function AuthForm({ form: { button, action, inputs, otp, error } }: FormType) {
  const { Text } = Typography;
  return (
    <Form onFinish={action} className="auth__form">
      {otp && (
        <Form.Item className="auth__otp">
          <Input.OTP
            status={error ? "error" : ""}
            formatter={(str) => str.replace(/\D/g, "")}
            size="large"
            value={otp.value}
            onInput={(e) => otp.action(e.join(""))}
          />
        </Form.Item>
      )}

      {inputs &&
        inputs.map((input, id) => (
          <Form.Item key={id}>
            <Input
              className="auth__input"
              prefix={<input.icon />}
              status={error ? "error" : ""}
              size="large"
              type={input.type}
              placeholder={input.placeholder}
              value={input.value}
              onChange={(e) => input.action(e.target.value)}
            />
          </Form.Item>
        ))}

      {error && (
        <Text className="auth__error" type="danger">
          {error.message}
        </Text>
      )}

      {button && !button.isInvisible && (
        <Form.Item>
          <Button
            disabled={button.disabled}
            htmlType="submit"
            size="large"
            block
            type="primary"
          >
            {button.loader ? <LoadingOutlined /> : button.text}
          </Button>
        </Form.Item>
      )}
    </Form>
  );
}

export default AuthForm;
