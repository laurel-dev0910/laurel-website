import { Document, Schema, model, models } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  token: string;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    token: { type: String, required: false, unique: true },
  },
  { timestamps: true }
);

const User = models.User || model<IUser>('User', UserSchema);

export default User;
