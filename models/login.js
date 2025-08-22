import mongoose from 'mongoose';

const loginSchema = new mongoose.Schema(
  {
    user_id: String,
    password: String
  },
  { collection: 'login' }
);

export default mongoose.model('login', loginSchema);