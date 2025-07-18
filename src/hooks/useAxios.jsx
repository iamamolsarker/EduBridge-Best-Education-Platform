import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `https://edu-bridge-server-xi.vercel.app`
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;