import jwt from 'jsonwebtoken';
import userModel from '../Model/user.model.js';
import redisClient from '../Service/Redis.service.js';

const middleware = {
    verifyToken: async (req, res, next) => {
        try {
            let token;
            token=req.cookies.token

            if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
                token = req.headers.authorization.split(' ')[1];
            }

            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "Not authorized to access this route"
                });
            }

            const isBlacklisted=await redisClient.get(token);
            if(isBlacklisted){
                res.cookie("token","")
                res.status(401).josn({
                    success:false,
                    message:"already token exit",
                    error:"already token exit"
                })
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await userModel.findById(decoded.id);
            next();
        } catch (error) {
            res.status(401).json({
                success: false,
                message: "Not authorized to access this route"
            });
        }
    }
};

export default middleware;