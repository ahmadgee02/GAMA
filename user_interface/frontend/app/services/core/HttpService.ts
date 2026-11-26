import axios from "axios";
import toast from 'react-hot-toast';

// Global Axios Settings
axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL;
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.timeout = 10000;

axios.interceptors.response.use(
  (value) => Promise.resolve(value),
  (error) => {
    const data = error?.response?.data;
    console.info('API response error', data ?? error?.message);

    const detail = data?.detail;
    const errordetails = Array.isArray(detail) ? detail[0] : detail;

    const errormsg = (typeof errordetails === 'string'
      ? errordetails
      : errordetails?.msg || errordetails?.message || errordetails?.error)
      || (error?.response ? "Something went wrong. Please try again." : "Cannot reach the server. Please try again.");

    toast.error(errormsg)
    return Promise.reject(error);
  }
);


const http = {
  get: axios.get,
  post: axios.post,
  put: axios.put,
  patch: axios.patch,
  delete: axios.delete,
};


export default http;

export const setAuthToken = (token: string) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization']
  }
};
