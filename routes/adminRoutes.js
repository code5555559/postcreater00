import express from 'express';
import { deleteUser, getAllUsers } from '../controllers/adminControllers.js';
import authMiddleware from '../middleware/authMiddleware.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const adminRoutes = express.Router();


adminRoutes.get('/users', authMiddleware, roleMiddleware('admin'), getAllUsers);
adminRoutes.delete('/users/:id', authMiddleware, roleMiddleware('admin'), deleteUser);

export default adminRoutes;