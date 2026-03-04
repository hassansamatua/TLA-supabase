// Generate correct bcrypt hash for admin123
const bcrypt = require('bcryptjs');

async function generateHash() {
  const password = 'admin123';
  const saltRounds = 12;
  
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    console.log('Password:', password);
    console.log('Hash:', hash);
    console.log('Salt rounds:', saltRounds);
    
    // Test the hash
    const isValid = await bcrypt.compare(password, hash);
    console.log('Verification test:', isValid);
    
    return hash;
  } catch (error) {
    console.error('Error generating hash:', error);
  }
}

generateHash();
