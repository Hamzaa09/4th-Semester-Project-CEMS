// middleware/isVisitor.js

import { UserModel } from "../model/user.model.js";

const isVisitor = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req._id);

    if (!user) {
      return res.status(403).json({
        message: "User doesn't exists!",
        success: false,
      });
    }

    if (user.role.includes("visitor")) {
      return res.status(403).json({
        message: "Access Denied!",
        success: false,
      });
    }

    next();
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal Server Error", success: false });
  }
};

export default isVisitor;
