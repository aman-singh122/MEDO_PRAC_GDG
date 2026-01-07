const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user || !req.user.role) {
        return res.status(403).json({
          success: false,
          message: "Access denied"
        });
      }

      
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to perform this action"
        });
      }

      next(); // ✅ role allowed
    } catch (err) {
      res.status(500).json({
        success: false,
        message: "Role verification failed"
      });
    }
  };
};

export default roleMiddleware;
