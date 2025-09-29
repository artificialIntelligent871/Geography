interface User {
  token?: string;
}

interface UserDetails {
  photo: string | null;
  userName: string;
  userMobile: string;
  userEmail: string;
  role: string;
}

interface AddAdminUserData {
  adminUserId: string;
  adminUserName: string;
  adminUserMobile: string;
  adminUserEmail: string;
  adminUserTypeId: string;
  photo?: string | null | undefined;
  pancard?: string;
  pancard2?: string;
  aadhaarCard?: string | null;
  emergencyContactName: string;
  emergencyContactNumber: string;
  emergencyContactRelationship: string;
  isSuperAdmin?: number;
  isDelete?: boolean;
  createdDatetime?: string;
  updatedDatetime?: string;
}
