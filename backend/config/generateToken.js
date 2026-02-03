import jwt1 from "jsonwebtoken"

const generateToken = (id) => {
    return jwt1.sign({id}, process.env.JWT_SECRET , {
        expiresIn: "30d",
    });
};

export default generateToken;