import express from "express";
import passport from "passport";
import jwt from 'jsonwebtoken'


const router = express.Router();

router.use(passport.initialize());

router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/api/auth/failure', session: false }),
  (req, res) => {
    const token = jwt.sign({ uid: req.user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const name = process.env.SESSION_COOKIE_NAME || 'upivot_sid';
    const isProd = process.env.NODE_ENV === 'production';
    res.cookie(name, token, {
      httpOnly: true,
      secure: isProd ? true : false,
      sameSite: 'lax',
      maxAge: 7 * 24 * 3600 * 1000
    });
    
    // Send user info in the redirect URL for better UX
    const userInfo = encodeURIComponent(JSON.stringify({
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      picture: req.user.picture
    }));
    
    res.redirect(`http://localhost:3000/dashboard?user=${userInfo}&msg=success`);
  }
);

router.get('/failure', (_req, res) => {
  res.status(401).json({ error: { code: 'OAUTH_FAIL', message: 'Google sign-in failed' } });
});

router.post('/logout', (req, res) => {
  const cookieName = process.env.SESSION_COOKIE_NAME || 'upivot_sid';
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });
  res.json({ message: 'Logged out successfully' });
});

export default router;