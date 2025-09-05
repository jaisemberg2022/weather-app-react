import axios from "axios";
import type { useGetAxiosProps } from "../interfaces/base";

export const useGetAxios = async (props: useGetAxiosProps) => {
    const {url,params} = props;
    const response = await axios.get(url, {
        params: (params !== null) && params,  
    });
    return response;
}