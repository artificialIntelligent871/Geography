interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
  stepNames: string[];
  isLoading?: boolean;
}

interface CountryData {
  countryName: string;
  countryId: string;
}

interface StateData {
  stateName: string;
  stateId: string;
  countryId?: string;
}
interface ErrorFormat {
  success: boolean;
  status: string;
  message: string;
}
interface ErrorType {
  type?: string;
  message?: string;
  response?: ErrorFormat;
}

interface DepartmentDataProps {
  departmentId?: string;
  departmentName: string;
}
interface TaskTypeDataProps {
  taskTypeId?: string;
  taskTypeName: string;
}
interface IndustryScaleDataProps {
  industryScaleId?: string;
  industryScaleName: string;
  minRevenue: number | null;
  maxRevenue: number | null;
}

interface MeetingTypeDataProps {
  meetingTypeId?: string;
  meetingTypeName: string;
}

// interface TaskTypeResponse {
//   message: string;
//   currentPage: number;
//   totalCount: number;
//   hasMore: boolean;
//   pageSize: number;
//   totalPage: number;
//   data: TaskTypeData[];
// }
interface MeetingTypeResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: MeetingTypeData[];
}
interface IndustryScaleResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: IndustryScaleData[];
}
interface DepartmentResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: DepartmentData[];
}
interface AdminUserListResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: AddAdminUserData[];
}
interface AdminUserTypeResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: AdminUsertypeData[];
}
interface AdminUsertypeData {
  adminUserTypeId?: string;
  adminUserTypeName: string;
}
interface AddAdminUserData {
  adminUserId?: string;
  adminUserName: string;
  adminUserMobile: string;
  adminUserEmail: string;
  adminUserTypeId: string;
  aadharcard?: string | null;
  pancard?: string | null;
  photo?: string | null;
  emergencyContactName?: string;
  emergencyContactNumber?: string;
  emergencyContactRelationship?: string;
}

interface EngagementResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: EngagementData[];
}
interface KpiResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: KpiData[];
}
interface IndustryResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: IndustryData[];
}

interface EngagementData {
  engagementTypeId?: string;
  engagementTypeName: string;
}
interface IndustryData {
  industryId?: string;
  industryName: string;
}

interface KpiData {
  KPIMasterId?: string;
  KPIName: string;
  KPILabel: string;
  industryId?: string;
  isIndustrySpecific?: boolean;
}

interface CountryResponse {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: CountryData[];
}
interface CountryData {
  countryName: string;
  countryId: string;
}
interface DepartmentData {
  departmentId?: string;
  departmentName: string;
}
interface TaskTypeData {
  taskTypeId?: string;
  taskTypeName: string;
}
interface MeetingTypeData {
  meetingTypeId?: string;
  meetingTypeName: string;
}
interface IndustryScaleData {
  industryScaleId?: string;
  industryScaleName: string;
  minRevenue: number | null;
  maxRevenue: number | null;
}
interface ConsultantDataProps {
  consultantId: string;
  consultantName: string;
  isDeactivated?: boolean;
  consultantMobile?: string;
}

interface AdminUserTypeDataProps {
  adminUserTypeId: string;
  adminUserTypeName: string;
}

interface EngagementTypeDataProps {
  engagementTypeId?: string;
  engagementTypeName: string;
}
interface KpiDataProps {
  KPIMasterId?: string;
  KPIName: string;
  KPILabel: string;
  industryId?: string;
  isIndustrySpecific?: boolean;
}

interface IndustryTypeDataProps {
  industryId: string;
  industryName: string;
}

interface CoreParameterDataProps {
  coreParameterId: string;
  coreParameterName: string;
  departmentId?: string;
}
interface EventData {
  eventId: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
}

interface TaskData {
  taskId: string;
  taskName: string;
  taskDescription: string;
  taskDeadline: string;
}

interface MeetingData {
  meetingId: string;
  topic: string;
  agenda: string;
  meetingDate: string;
}

interface ImportantDateData {
  dateId: string;
  label: string;
  note: string;
  date: string;
}

interface FilterDataProps {
  filter: T | null;
  enable?: boolean;
}

interface SubParametersStatusDataProps {
  subParameterStatusId: string;
  subParameterStatus: string;
  subParameterStatusOrder: number;
  winLostSubPara: number | null;
}

interface AddUpdateSubParaStatus {
  subParameterStatus?: string;
  subParameterStatusOrder?: number;
  winLostSubParam?: number | null;
  subParameterStatusId?: string;
  sequence?: number;
}

interface SubPeraStatusProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: SubParaDataProps | undefined;
}

interface SubParaDataProps {
  subParameterStatusId: string;
  subParameterStatus: string;
  subParameterStatusOrder?: number;
  winLostSubPara?: number | null;
}

interface Industry {
  industryName: string;
  industryId: string;
}

interface CoreParameter {
  coreParameterName: string;
  coreParameterId: string;
}

interface Option {
  label: string;
  value: string;
}

interface IndustryOption {
  industryName: string;
  industryId: string;
}
interface IndustryScaleOption {
  industryScaleName: string;
  industryScaleId: string;
  minRevenue?: number | null;
  maxRevenue?: number | null;
}
interface EngagementTypesOption {
  engagementTypeName: string;
  engagementTypeId: string;
}

interface CompanyData {
  companyId?: string;
  companyName: string;
  annualTurnOver: string | number;
  businessStartDate: string;
  companyAddress: string;
  companyAdminEmail: string;
  companyAdminMobile: string;
  companyAdminName: string;
  companyBillingName: string;
  companyGst: string;
  companyMobile: string;
  companyWebsite: string;
  accountPOC: string;
  accountPocMobile: string;
  accountsPocEmail: string;
  pancardNumber?: string;
  cityId: string;
  stateId: string;
  countryId: string;
  industryId: string;
  industryScaleId: string;
  engagementTypeId: string;
  sahayTeamMates: string[];
  superAdmin: string;
  consultants: string[];
  logo?: string | null;
  pancard?: string | null;
  aadhaar?: string | null;
}
interface SubParameter {
  data: SubParameterData;
}

interface SubParameterData {
  subParameterId: string;
  subParameterName: string;
  coreParameterId: string;
  coreParameterName?: string;
  isIndustrySpecific: boolean;
  subParameterIndustries?: Industry[];
  parentSubParameter?: SubParameter | null;
  isChildParameter: boolean;
  parentSubParameterId?: string | null;
}

// interface SubParaPaging {
//   status?: number;
//   currentPage?: number;
//   message?: string;
//   totalCount?: number;
//   hasMore?: boolean;
//   pageSize?: number;
//   totalPage?: number;
//   search?: string;
//   sortBy?: string;
//   data: SubParameter[];
// }

interface MeetingTypeStatusProps {
  srNo?: 1;
  meetingStatusId?: string;
  meetingStatus?: string;
  meetingStatusOrder?: number;
  winLostMeeting?: number | null;
  color?: string;
  [key: string]: number | string | null | undefined;
}

interface MeetingStatusProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: MeetingTypeStatusProps | undefined;
}

interface MeetingStatusData {
  meetingStatusId: string;
  meetingStatusOrder: number;
  result?: "win" | "loss" | null;
  winLostMeeting?: number | null;
}

interface TaskTypeStatusProps {
  srNo?: 1;
  taskStatusId?: string;
  taskStatus?: string;
  taskStatusOrder?: number;
  winLostTask?: number | null;
  color?: string;
  [key: string]: number | string | null | undefined;
}

interface TaskStatusProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: TaskTypeStatusProps | undefined;
}

interface TaskStatusData {
  taskStatusId: string;
  taskStatusOrder: number;
  result?: "win" | "loss" | null;
  winLostTask?: number | null;
}

interface HealthScoreData {
  srNo?: number;
  defaultScore: number;
  subParameterId: string;
  subParameterName: string;
}

interface CompanyDetails {
  srNo: number;
  companyName: string;
  annualTurnOver: number;
  companyId: string;
  logo: string;
  pancard: string | null;
  businessStartDate: string; // ISO date string
  companyAddress: string;
  companyAdminEmail: string;
  companyAdminName: string;
  companyAdminMobile: string;
  companyBillingName: string;
  companyGst: string;
  companyMobile: string;
  companyWebsite: string;
  accountPOC: string;
  accountsPocEmail: string | null;
  pancardNumber: string;
  industryScaleName: string;
  industryName: string;
  cityName: string;
  logoUrl: string;
}

interface ConsultantDetails {
  consultantId: string;
  consultantName: string;
  consultantMobile: string;
  consultantEmail: string;
  photo: string | null;
  pancard: string | null;
}

interface RolePermission {
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  employeeMobile: string;
  companyId: string;
  employeeType: string; // You can restrict this more based on allowed values
  departmentId: string;
  designationId: string;
  isSuperAdmin: boolean;
  sahayEmId: string | null;
  reportingManagerId: string;

  company: {
    companyAdminName: string;
    companyId: string;
  };

  reportingManager: {
    employeeEmail: string;
    employeeId: string;
    employeeName: string;
  };

  departmentName: string;
  designationName: string;
}

interface ModuleDetails {
  srNo: number;
  moduleId: string;
  moduleName: string;
  moduleKey: string;
  parentId: string | null;
  parent?: string | null | string[];
}

interface PermissionDetails {
  srNo: number;
  permissionId: string;
  permissionName: string;
  permissionDisplayName: string;
  funtionalityId: string;
  sequence: number;
  createdDatetime: string; // ISO date string
  updatedDatetime: string; // ISO date string
}

interface Permission {
  Add: boolean;
  Edit: boolean;
  Delete: boolean;
  View: boolean;
}

interface PermissionsResponse {
  [moduleKey: string]: Permission;
}

interface AdminUserType {
  adminUserTypeId: string;
  adminUserTypeName: string;
  createdBy: string;
  updatedBy: string;
  isDelete: boolean;
}

interface BaseResponse<T> {
  success: boolean;
  status: number;
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  sortBy: string;
  sortOrder?: "asc" | "desc";
  data: T[];
}
interface Consultant {
  consultantId: string;
  consultantName?: string;
  consultantMobile?: string;
  consultantEmail?: string;
  photo?: string | null;
  pancard?: string | null;
  isDeactivated?: boolean;
}

interface CoreParameter {
  coreParameterId: string;
  coreParameterName: string;
  departmentId: string;
  departmentName: string;
}

interface SimpleCompanyDetails {
  companyId: string;
  companyName: string;
  logo: string;
  pancard: string | null;
  gstCertificate: string;
  annualTurnOver: number;
  businessStartDate: string; // ISO 8601 string
  companyAddress: string;
  companyAdminEmail: string;
  companyAdminName: string;
  companyAdminMobile: string;
  companyBillingName: string;
  companyGst: string;
  companyMobile: string | null;
  companyWebsite: string;
  accountPOC: string;
  accountsPocEmail: string;
  pancardNumber: string;
  Industry: {
    industryId: string;
    industryName: string;
  };
  cityId: string;
  cityName: string;
  stateId: string;
  stateName: string;
  countryId: string;
  countryName: string;
  consultants: string[];
  sahayTeamMates: string[];
  superAdmin: string;
  engagementTypeId: string;
}

interface HealthScore {
  scoreArray: {
    subParameterId: string;
    score: string;
  }[];
}

interface LevelDataProps {
  levelId?: string;
  levelName: string;
  isDefault?: boolean;
  sequence?: number;
}
interface LevelAssignDataProps {
  cpLevelJunctionId?: string;
  coreParameterId: string;
  levelId: string;
  subParameterId: string[];
}

interface UpdateResponse<T> {
  status: string;
  message: string;
  success: boolean;
  data?: T;
}

interface ProjectStatus {
  projectStatusId?: string;
  projectStatus: string;
  projectStatusOrder?: number;
  winLostProject?: number | null;
  color?: string;
}

interface ProjectStatusFormModalProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData?: ProjectStatus;
}

interface CommonResponse<T> {
  message: string;
  currentPage: number;
  totalCount: number;
  hasMore: boolean;
  pageSize: number;
  totalPage: number;
  data: T;
}

interface ProjectStatusModalProps {
  isModalOpen: boolean;
  modalClose: () => void;
  modalData: ProjectStatus;
}

interface OrderUpdate {
  id: string;
  index: number;
}
