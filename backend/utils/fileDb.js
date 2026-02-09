const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/users.json');

// Read all users
const readUsers = () => {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Write users to file
const writeUsers = (users) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing users:', error);
    return false;
  }
};

// Get user by ID
const getUserById = (id) => {
  const users = readUsers();
  return users.find(user => user.id === parseInt(id));
};

// Get user by email
const getUserByEmail = (email) => {
  const users = readUsers();
  return users.find(user => user.email === email);
};

// Create new user
const createUser = (userData) => {
  const users = readUsers();
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id: newId, ...userData, favorites: [] };
  users.push(newUser);
  writeUsers(users);
  return newUser;
};

// Update user
const updateUser = (id, userData) => {
  const users = readUsers();
  const index = users.findIndex(user => user.id === parseInt(id));
  if (index === -1) return null;
  users[index] = { ...users[index], ...userData, id: parseInt(id) };
  writeUsers(users);
  return users[index];
};

// Delete user
const deleteUser = (id) => {
  const users = readUsers();
  const filteredUsers = users.filter(user => user.id !== parseInt(id));
  if (users.length === filteredUsers.length) return false;
  writeUsers(filteredUsers);
  return true;
};

module.exports = {
  readUsers,
  writeUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser
};
