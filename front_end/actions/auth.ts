"use server";

import { AxiosServer } from "@/lib/axios-server";
import { IForm } from "@/types";
import { AxiosResponse } from "axios";
import { cookies } from "next/headers";

export const loginAndsignUpAction = async (endPoint: string, form: IForm) => {
  try {
    const response = await AxiosServer("post", endPoint, undefined, form);
    await saveAuthCookies(response);

    return {
      success: true,
      data: response.data.data || null,
    };
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

const saveAuthCookies = async (response: AxiosResponse) => {
  const cookieStore = await cookies();

  response.headers["set-cookie"]?.forEach((cookie: string) => {
    const [pair] = cookie.split(";");
    const [name, ...value] = pair.split("=");

    if (["accessToken"].includes(name)) {
      cookieStore.set(name, value.join("="), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
      });
    }
  });
};

export const logOutAction = async () => {
  try {
    await AxiosServer("post", "auth/logout");
    const cookieStore = await cookies();
    cookieStore.delete("accessToken");

    return {
      success: true,
      message: "Logged out successfully",
    };
  } catch {
    return {
      success: false,
      message: "Logout failed, please try again.",
    };
  }
};
