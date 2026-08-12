import axiosClient from './axiosClient';
import { generateFakeDate } from '../utils/generateFakeDate';
export const getAllPosts = async () => {
    const response = await axiosClient.get('/posts');
    return (response.data.map(post => ({ ...post, date: generateFakeDate(post.id) })));
}
export const getPostById = async (id) => {
    const response = await axiosClient.get(`/posts/${id}`);
    return ({ ...response.data, date: generateFakeDate(id) })
}
export const getCommentsByPostId = async (id) => {
    const response = await axiosClient.get(`/posts/${id}/comments`);
    return response.data;
}