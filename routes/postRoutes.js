import express from 'express';
import { createPost, deletePost, getAllPosts, updatePost } from '../controllers/postControllers.js';
import authMiddleware from '../middleware/authMiddleware.js';

const postRoutes = express.Router();

postRoutes.get('/getposts',getAllPosts);
postRoutes.post('/create-post',authMiddleware,createPost);
postRoutes.put('/update-post/:id',authMiddleware,updatePost);
postRoutes.delete('/delete-post/:id',authMiddleware,deletePost);


export default postRoutes;