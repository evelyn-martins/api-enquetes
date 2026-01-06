import jwt from 'jsonwebtoken';
import { configDotenv } from 'dotenv';

configDotenv();

export function decode(token) {
    return jwt.verify(token, process.env.JWT_SECRET)
}