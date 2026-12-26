const jwt = require('jsonwebtoken');

// Creates a signed JWT containing the user's id and role.
// This token is sent back to the client after login/register
// and must be included in the Authorization header for protected routes.
const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

module.exports = generateToken;
