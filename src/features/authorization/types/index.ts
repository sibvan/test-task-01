import type { ElementType } from "react";

export type HeaderContent = {
  header: { title: string; subtitle?: string; back?: { action: () => void } };
};

export type authStep = "step1" | "step2" | "step3";

export type AuthStore = {
  currentState: authStep;
  token: string;
  toStep1: () => void;
  toStep2: (token: string) => void;
  toStep3: (token: string) => void;
};

export type Otp = {
  code: string;
  time: number;
};

export type Input = {
  type: string;
  placeholder: string;
  value: string;
  action: (value: string) => void;
  icon: ElementType;
};

export type FormType = {
  form: {
    error: Error | null;
    otp?: {
      value: string;
      action: (value: string) => void;
    };
    button: {
      text: string;
      disabled: boolean;
      isInvisible?: boolean | null;
      loader: boolean;
    };
    inputs?: Input[];
    action: () => void;
  };
};

export type User = {
  email: string;
  password: string;
};
