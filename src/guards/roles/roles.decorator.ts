/* eslint-disable prettier/prettier */
import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = 'roles'
//custom decorator 
export const Roles = (...role :string[]) => SetMetadata(ROLES_KEY, role)  