// Role-Based Access Control (RBAC) Middleware
const rbacMiddleware = (allowedRoles = []) => {
  return async (req, res, next) => {
    try {
      // Ensure user is authenticated (should be attached by authMiddleware)
      if (!req.user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      // If no specific roles are required, just check if user is authenticated
      if (!allowedRoles || allowedRoles.length === 0) {
        return next();
      }

      // Check if user has admin role
      const userRole = req.user.isAdmin ? 'admin' : 'user';
      
      // Check if user's role is in the allowed roles
      if (allowedRoles.includes(userRole)) {
        return next();
      }

      // User doesn't have required role
      return res.status(403).json({ 
        error: 'Access denied. You do not have permission to access this resource.',
        requiredRoles: allowedRoles,
        userRole: userRole
      });
    } catch (error) {
      res.status(500).json({ error: 'Authorization failed' });
    }
  };
};

module.exports = rbacMiddleware;
