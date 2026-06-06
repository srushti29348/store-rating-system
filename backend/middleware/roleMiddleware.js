exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({
      message: "Admin access required",
    });
  }

  next();
};

exports.isStoreOwner = (req, res, next) => {
  if (!req.user || req.user.role !== "STORE_OWNER") {
    return res.status(403).json({
      message: "Store owner access required",
    });
  }
  next();
};

exports.isUser = (req, res, next) => {
  if (req.user.role !== "USER") {
    return res.status(403).json({
      message: "User access required",
    });
  }

  next();
};