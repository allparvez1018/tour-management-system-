import { Types } from "mongoose";


export enum Role {
    SUPER_ADMIN = "SUPPER_ADMIN",
    ADMIN = "ADMIN",
    USER = "USER",
    GUIDE = "GUIDE"
}

export interface IAuthProvider {
    provider : string;
    providerId : string
}

export enum IsActive {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    BLOCKED = "BLOCKEd"
}


export interface IUser {
    name: string;
    email: string;
    password: string;
    phone ?: string;
    picture ?: string;
    address ?: string;
    isDeleted ?: string;
    isActive ?: IsActive;
    isVerified ?:  boolean;
    role: Role;
    auths: IAuthProvider[];
    bookings ?: Types.ObjectId[]
    guides ?: Types.ObjectId[]
}