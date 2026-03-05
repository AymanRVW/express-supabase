const users = [
  { id: 1, name: 'Ayman', email: 'ayman@example.com' },
  { id: 2, name: 'Sam', email: 'sam@example.com' },
];

function getUsers(_req, res) {
  res.status(200).json({ success: true, data: users });
}

function getUserById(req, res, next) {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    const error = new Error(`User with id ${userId} not found`);
    error.status = 404;
    return next(error);
  }

  return res.status(200).json({ success: true, data: user });
}

function createUser(req, res, next) {
  const { name, email } = req.body;

  if (!name || !email) {
    const error = new Error('Both name and email are required');
    error.status = 400;
    return next(error);
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
  };

  users.push(newUser);
  return res.status(201).json({ success: true, data: newUser });
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
};
