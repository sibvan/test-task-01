import { useMutation } from "@tanstack/react-query";
import type { UseMutationResult } from "@tanstack/react-query";
import type { User } from "../types";
import { checkLogin, checkOtp } from "./mockAuth";

export const useLogin = (): UseMutationResult<string, Error, User> =>
  useMutation({
    mutationFn: checkLogin as (user: User) => Promise<string>,
  });

export const useOtp = (): UseMutationResult<string, Error, string> =>
  useMutation({
    mutationFn: checkOtp as (code: string) => Promise<string>,
  });
