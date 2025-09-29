import { useSelector } from "react-redux";
import { getUserPermission } from "@/features/selectors/auth.selector";

export const useHasPermission = (
  moduleKey: string | string[],
  routePermission: string,
): boolean => {
  const permissions = useSelector(getUserPermission);

  if (!permissions) return false;

  const moduleKeysArray = Array.isArray(moduleKey) ? moduleKey : [moduleKey];

  // Check if any of the module keys have the required permission
  return moduleKeysArray.some((key) => {
    const modulePermission = permissions[key];
    if (!modulePermission) return false;

    // Convert routePermission to lowercase to match the permission object keys
    const permissionKey = routePermission.toLowerCase() as keyof Permission;
    return modulePermission[permissionKey] === true;
  });
};
