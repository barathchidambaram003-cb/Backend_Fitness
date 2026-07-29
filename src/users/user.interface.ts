import { Role } from '../common/enums/role.enum';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // stored hashed
  role: Role;
}