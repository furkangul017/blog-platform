import axiosClient from './axiosClient';
export const getAllPosts = async () => {
    const response = await axiosClient.get('/posts');
    return response.data;
}
export const getPostById = async (id) => {
    const response = await axiosClient.get(`/posts/${id}`);
    return response.data;
}
export const getCommentsByPostId = async (id) => {
    const response = await axiosClient.get(`/posts/${id}/comments`);
    return response.data;
}