import { Role } from '../constants/roles';

export { Role };

export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  departmentId?: string;
  registeredEvents: string[];
  notificationPrefs: {
    email: boolean;
    inApp: boolean;
    push: boolean;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
