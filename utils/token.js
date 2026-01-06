import jwt from "jsonwebtoken";


export const signAdminToken = (userId) =>
jwt.sign({ id: userId, role: "admin" },
     process.env.JWT_SECRET, 
     { expiresIn: process.env.JWT_EXPIRES || "1d" });


export const signParentToken = (parentId) =>
jwt.sign({ id: parentId, role: "parent" },
     process.env.JWT_SECRET, 
     { expiresIn: process.env.JWT_PARENT_EXPIRES || "7d" });


export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);