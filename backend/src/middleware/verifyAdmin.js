
const { auth, db } = require('../config/firebase');

async function verifyAdmin(req, res, next) {
  try {
    const authorization = req.headers.authorization || '';

    if (!authorization.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token required.',
      });
    }

    const token = authorization.slice(7);
    const decodedToken = await auth.verifyIdToken(token);

    const adminDoc = await db
      .collection('admins')
      .doc(decodedToken.uid)
      .get();

    if (!adminDoc.exists) {
      return res.status(403).json({
        success: false,
        message: 'Admin access denied.',
      });
    }

    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Admin verification failed:', error.message);

    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token.',
    });
  }
}

module.exports = verifyAdmin;
