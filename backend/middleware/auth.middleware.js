import jwt from 'jsonwebtoken';
import redisClient from '../services/redis.service.js';

export const authUser = (req, res, next) => {
    
    try {
        const token = req.cookies.token || req.headers.authorization.split(' ')[1];


        if (!token) {
           return res.status(401).send({ error: 'Unauthorized User' });
        }
        // const isBlacklisted =  redisClient.get(token);



        // if (isBlacklisted) {

        //     res.cookie('token', '');
        //     return res.status(401).send({ error: 'blacklisted User' });
        // }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {

        res.status(401).send({ error: 'Please authenticate' });
    }
    };