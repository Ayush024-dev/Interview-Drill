import mongoose from 'mongoose';

const ProviderSchema = new mongoose.Schema({
  provider: String,
  providerId: String
}, { _id: false });

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, index: true, required: true },
  name: String,
  picture: String,
  providers: [ProviderSchema]
}, { timestamps: { createdAt: true, updatedAt: false } });

const User=mongoose.model('User', userSchema);

export default User;
