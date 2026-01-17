const checkRole = (role) => {
  try {
    return (req, res, next) => {
      if (!req.user.role !== role) {
        return res
          .status(403)
          .json({ message: "your not allowed for this role" });
      }
      next();
    };
  } catch (error) {
    return res.status(403).json({ message: "Role authrization failed" });
  }
};

export default checkRole;
