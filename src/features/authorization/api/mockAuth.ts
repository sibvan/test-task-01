import type { User, Otp } from "../types";
const user = { email: "admin@mail.com", password: "123456" };

const OTP_TTL = 60_000;

const otp: Otp = {
  code: "",
  time: 0,
};

const checkLogin = async ({ email, password }: User) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (email === user.email && password === user.password) {
          otp.code = "123456";
          otp.time = Date.now();
          resolve("temp-token");
        } else {
          reject(new Error("Wrong email or password"));
        }
      } catch {
        reject(new Error("Network error, try again"));
      }
    }, 1000);
  });
};

const checkOtp = async (code: string) => {
  const isOtpValid = Date.now() - otp.time < OTP_TTL;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (code === otp.code && isOtpValid) {
          resolve("access-token");
        } else if (code === otp.code && !isOtpValid) {
          const error = new Error("OTP is expired");
          error.name = "otpExpired";
          reject(error);
        } else {
          reject(new Error("Invalid code"));
        }
      } catch {
        reject(new Error("Network error, try again"));
      }
    }, 1000);
  });
};

export { checkLogin, checkOtp };
