import axios, { AxiosError } from "axios";

const client = axios.create({
  baseURL: "https://api.pgcinetech.ir/api/v1/",
});

client.defaults.headers.common["Accept-Language"] = "fa";

// اینترسپتور برای مدیریت خطاها
client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      return Promise.reject(error.response.data); // خطاهای سرور را برمی‌گرداند
    } else if (error.request) {
      return Promise.reject({ detail: "مشکل در ارسال درخواست به سرور." });
    } else {
      return Promise.reject({ detail: error.message });
    }
  }
);

export async function login(username: string, password: string) {
  try {
    const { data } = await client.post("token/", { username, password });
    return data;
  } catch (error) {
    throw error;
  }
}

export async function products() {
  try {
    const { data } = await client.get("inventory/products/");
    return data;
  } catch (error) {
    throw error;
  }
}
