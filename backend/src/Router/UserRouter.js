import express from 'express'
import { body } from "express-validator";
import { 
    register, 
    login, 
    forgotPassword, 
    resetPassword,
    getProfile,
    updateProfile, 
    logout,
    getalluser
} from '../Controllers/authController..js';
import middleware from '../Middleware/middleware.js';

const router = express.Router()

// Validation middleware
const registerValidation = [
    body('email').isEmail().withMessage("Email is invalid"),
    body('username').notEmpty().withMessage("Username is required"),
    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long")
];

const loginValidation = [
    body('email').isEmail().withMessage("Email is invalid"),
    body("password").notEmpty().withMessage("Password is required")
];

const passwordValidation = [
    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long")
];

// Auth routes
router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.post("/forgot-password", 
    body('email').isEmail().withMessage("Email is invalid"),
    forgotPassword
);
router.post("/reset-password", passwordValidation, resetPassword);

// Protected profile routes
router.get("/profile", middleware.verifyToken, getProfile);
router.put("/update-profile", middleware.verifyToken, [
    body('email').optional().isEmail().withMessage("Email is invalid"),
    body('username').optional().notEmpty().withMessage("Username cannot be empty"),
    body('profile').optional().isString().withMessage("Profile must be a string"),
], updateProfile);
router.get("/logout", middleware.verifyToken, logout);
router.get("/all", middleware.verifyToken, getalluser);
export default router