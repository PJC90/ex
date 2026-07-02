const User = require('../models/user.model');

// GET /api/users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:id
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      const error = new Error('Utente non trovato');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/:id
// PUT /api/users/6a4510b0e21c6c3e64bb1c74
const updateUser = async (req, res, next) => {
  try {
    if (req.params.id !== req.user.id) {
      const error = new Error('Non puoi modificare un altro utente');
      error.statusCode = 403;
      throw error;
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      const error = new Error('Utente non trovato');
      error.statusCode = 404;
      throw error;
    }

    const { name, email, password } = req.body;

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password; // ri-hashata dall'hook pre('save')

    await user.save();

    res.json({
      success: true,
      data: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/users/:id
const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id !== req.user.id) {
      const error = new Error('Non puoi eliminare un altro utente');
      error.statusCode = 403;
      throw error;
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      const error = new Error('Utente non trovato');
      error.statusCode = 404;
      throw error;
    }

    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUserById, updateUser, deleteUser };
