import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const protect = async (req, res, next) => {
  let token;
  const cookieName = process.env.SESSION_COOKIE_NAME || 'upivot_sid';
  // console.log("cookie", req.cookie)
  // console.log("cookies",req.cookies)
  const currtoken = req.cookies[cookieName];

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  else if (currtoken) {
    token = currtoken;
  }
  else {
    return res.status(401).json({
      error: {
        code: 'UNAUTH', message: 'Login required'
      },
      loggedIn: false
    })
  }

  try {
    const { uid } = jwt.verify(token, process.env.JWT_SECRET);
    req.uid = uid;
    const user = await User.findById(uid);

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: 
      { code: 'BAD_TOKEN', message: 'Invalid request!!'}
    })
  }
};
