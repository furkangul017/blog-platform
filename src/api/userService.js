import axiosClient from './axiosClient';

export const getUserById = async (id) => {
    const response = await axiosClient.get(`/users/${id}`);
    return response.data;
}