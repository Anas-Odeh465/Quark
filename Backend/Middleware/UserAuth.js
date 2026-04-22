const jwt = require('jsonwebtoken');
const config = require('../Configuration/config');

module.exports = (req, res, next) => {
  try{
    const token = req.cookies.auth_token;
    console.log('token: ',token);
    if (!token) {
      return res.status(401).json({ message: 'No token found' });
    }
  
    jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Invalid token' });
      }
      req.username = decoded.username;
      req.email = decoded.email;
      next();
    });
  }
  catch(err) {
    console.log(err);
  }
};