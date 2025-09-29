interface AuthContextType {
  isAuthenticated: boolean;
  appLoading: boolean;
  setToken: (token: string, user?: User | null) => void;
  clearToken: () => void;
  user: User | null;
}

// interface AuthState {
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   user: User | null;
//   token: string | null;
// }

interface CustomError {
  response?: {
    data?: {
      message?: string;
    };
  };
}

interface RootState {
  auth: AuthState;
}

interface AuthState {
  token: string | null;
  isLoading: boolean;
  isAuthenticated?: boolean;
  userPermission?: PermissionsResponse;
  user?: User | null;
}
interface PermissionData {
  srNo: number;
  employeeId: string;
  moduleId: string;
  permissionId: string;
  moduleName: string;
  moduleKey: string;
  permissionName: string;
}
