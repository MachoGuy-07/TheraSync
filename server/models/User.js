import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  location: { type: String, required: true },
  phoneNumber: { type: String, required: true }
}, {
  timestamps: true
});

const User = mongoose.model('User', userSchema);

export default User;
