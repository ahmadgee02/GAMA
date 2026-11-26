"use client";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectLoading,
  login,
  setUser,
  logout,
  selectUser
} from "@/store/redux/authSlice";
import { FC, useEffect } from 'react'
import type { loginData } from "../types";
import { useForm, SubmitHandler } from "react-hook-form"
import { useRouter } from 'next/navigation';
import { local_storage_web_key } from "@/utils/Constants";
import { isExpired, decodeToken } from "react-jwt";
import { User } from "@/types";
import Brand from "../components/common/Brand";

const LoginPage: FC = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoading);
  const user = useAppSelector(selectUser);
  const { register, handleSubmit } = useForm<loginData>()

  const onSubmit: SubmitHandler<loginData> = (data) => {
    dispatch(login(data, router));
  }

  useEffect(() => {
    // getting JWT token from local storage
    const token = localStorage.getItem(local_storage_web_key);

    if (token) {
      const myDecodedToken = decodeToken(token) as User;
      const isMyTokenExpired = isExpired(token);

      if (isMyTokenExpired) {
        dispatch(logout(router))
      }

      dispatch(setUser(myDecodedToken));
    }
  }, []);

  useEffect(() => {
    if (user) {
      router.push("/")
    }
  }, [user])

  return (
    <main className="grid min-h-dvh place-items-center bg-canvas px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Brand size="lg" />
        </div>

        <div className="panel p-6 sm:p-8">
          <h1 className="font-semibold text-fg">Sign in to your account</h1>
          <p className="mt-1 text-sm text-subtle">Use the email and password your admin gave you.</p>

          <form onSubmit={handleSubmit(onSubmit)} aria-busy={loading} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="label">
                Email
              </label>
              <input
                id="email"
                type="string"
                autoComplete="email"
                className="input"
                {...register("email", { required: true, maxLength: 50 })}
              />
            </div>

            <div>
              <label htmlFor="password" className="label">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                className="input"
                {...register("password", { required: true })}
              />
            </div>

            <button
              name="Sign in"
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default LoginPage;
