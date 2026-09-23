const fs = require('fs');
const path = require('path');

console.log('Setting up Elementary School Demo System...\n');

// Create necessary directories
const directories = [
  '/app/api/auth/[...nextauth]',
  '/app/api/students',
  '/app/api/teachers',
  '/app/api/grades',
  '/app/api/announcements',
  '/app/dashboard/admin',
  '/app/dashboard/teacher',
  '/app/dashboard/student',
  '/components',
  '/lib',
];

directories.forEach(dir => {
  const fullPath = path.join(__dirname, '..', dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✓ Created directory: ${dir}`);
  }
});

// Create .env.local file if it doesn't exist
const envPath = path.join(__dirname, '..', '.env.local');
if (!fs.existsSync(envPath)) {
  const envContent = `NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=${require('crypto').randomBytes(32).toString('hex')}
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✓ Created .env.local with random NEXTAUTH_SECRET');
}

console.log('\n✅ Setup complete!');
console.log('\nNext steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm run dev');
console.log('3. Visit: http://localhost:3000');
console.log('\nDemo credentials:');
console.log('Admin: admin@school.edu / admin123');
console.log('Teacher: teacher@school.edu / teacher123');
console.log('Student: student@school.edu / student123');