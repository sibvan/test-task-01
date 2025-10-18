import "./styles/auth.scss";
import AuthHeader from "./components/AuthHeader";
import AuthForm from "./components/AuthForm";
import { useEffect, useState } from "react";
import { useAuth } from "./store/auth";
import { useLogin, useOtp } from "./api/hooks";
import UserOutlined from "@ant-design/icons/UserOutlined";
import LockOutlined from "@ant-design/icons/LockOutlined";

function Authorization() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<Error | null>(null);

  const { currentState, toStep1, toStep2, toStep3 } = useAuth();

  const loginMutation = useLogin();
  const otpMutation = useOtp();

  const resetOtp = () => {
    setError(null);
    setOtp("");
  };

  const handleLogin = () => {
    loginMutation.mutate(
      { email, password },
      {
        onSuccess: (token) => {
          toStep2(token);
          setError(null);
        },
        onError: (error) => {
          setError(error);
        },
      }
    );
  };

  const handleOtp = () => {
    otpMutation.mutate(otp, {
      onSuccess: (token) => {
        toStep3(token);
        setError(null);
      },
      onError: (error) => {
        setError(error);
      },
    });
  };

  const handleBack = () => {
    toStep1();
    setError(null);
    setOtp("");
  };

  useEffect(() => {
    setError(null);
  }, [email, password, otp]);

  const authState = {
    step1: {
      header: {
        title: "Sign in to your account to continue",
      },
      form: {
        error: error ? error : null,
        action: handleLogin,
        button: {
          text: "Log in",
          disabled: loginMutation.isPending || !email || !password,
          loader: loginMutation.isPending,
        },
        inputs: [
          {
            type: "text",
            icon: UserOutlined,
            placeholder: "Email",
            value: email,
            action: setEmail,
          },
          {
            type: "password",
            icon: LockOutlined,
            placeholder: "Password",
            value: password,
            action: setPassword,
          },
        ],
      },
    },
    step2: {
      header: {
        back: {
          action: handleBack,
        },
        title: "Two-Factor Authentication",
        subtitle: "Enter the 6-digit code from the Google Authenticator app",
      },
      form: {
        error: error ? error : null,
        action: error && error.name === "otpExpired" ? resetOtp : handleOtp,
        otp: {
          value: otp,
          action: setOtp,
        },
        button: {
          disabled: otpMutation.isPending,
          loader: otpMutation.isPending,
          text: error && error.name === "otpExpired" ? "Get new" : "Continue",
          isInvisible: otp.length < 6 || (error && error.name !== "otpExpired"),
        },
      },
    },
    step3: {
      form: undefined,
      header: {
        title: "Welcome",
        subtitle: "You are logged in",
      },
    },
  };

  return (
    <div className="auth">
      <div className="auth__win">
        <AuthHeader header={authState[currentState].header} />
        {authState[currentState].form && (
          <AuthForm form={authState[currentState].form} />
        )}
      </div>
    </div>
  );
}

export default Authorization;
