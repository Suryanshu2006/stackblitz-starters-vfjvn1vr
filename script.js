
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'your-very-secure-secret-key'; // Use env variable in production

const encrypt = (payload) => {
  // Create JWT token (encrypt)
  const token = jwt.sign(payload, SECRET_KEY, { algorithm: 'HS256', expiresIn: '1h' });
  return token;
}

const decrypt = (token) => {
  try {
    // Verify and decode JWT token (decrypt)
    const decoded = jwt.verify(token, SECRET_KEY);
    return decoded;
  } catch (err) {
    console.error('Token verification failed:', err.message);
    return null;
  }
}

// Example usage:
const payload = { userId: 123, role: 'admin' };
const token = encrypt(payload);
console.log('Encrypted JWT Token:', token);
const decoded = decrypt(token);
if (decoded) {
  console.log('Decrypted Payload:', decoded);
  console.log('Success: JWT encryption and decryption works!');
}

module.exports = {
  encrypt,
  decrypt
}
