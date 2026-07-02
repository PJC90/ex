const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Il campo name è obbligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Il campo email è obbligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Il campo password è obbligatorio'],
      minlength: 6,
      select: false, // esclusa di default dalle query
    },
  },
  {
    timestamps: true,
  }
);

// Hasha la password solo se è stata modificata (creazione o cambio password)
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Confronta la password in chiaro con l'hash salvato
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
