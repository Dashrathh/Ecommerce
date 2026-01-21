import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const authorization = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log(authHeader);

    if (!authHeader) {
      return res.status(401).json({ message: "access token is missing " });
    }
    const token = authHeader.split(" ")[1];

    const decond = jwt.verify(token, process.env.JWT_SECRETKEY);
    req.user = decond;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired  token " });
  }
};

export default authorization;
