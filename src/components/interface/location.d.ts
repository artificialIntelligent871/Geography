interface StateDataProps {
  stateId?: string;
  stateName: string;
  countryId?: string;
  countryName?: string;
  srNo: number;
}

interface UpdateState {
  stateId?: string;
  stateName: string;
  countryId: string;
}

interface CityDataProps {
  cityId: string;
  cityName: string;
  stateId: string;
}

interface Country {
  srNo: number;
  countryName: string;
  countryId: string;
}

interface CountryResponse {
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
  data: Country[];
}
interface ConsultantResponse {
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
  data: Consultant[];
}

interface StateResponse {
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
  data: StateData[];
}
interface CityResponse {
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
  data: CityData[];
}

interface CountryData {
  countryId: string;
  countryName: string;
}

interface CreateCountryResponse {
  success: boolean;
  status: number;
  message: string;
  data: CountryData;
}

interface CreateStateResponse {
  success: boolean;
  status: number;
  message: string;
  data: StateData;
}
interface DashboardCountData {
  countryCount: number;
  stateCount: number;
  districtCount: number;
  blockCount: number;
  cityCount: number;
  localityCount: number;
}

interface DashboardCountResponse {
  success: boolean;
  status: number;
  message: string;
  data: DashboardCountData;
}

interface CityData {
  blockId: string;
  blockName: string;
  districtId: string;
  districtName: string;
  cityId: string;
  cityName: string;
  stateId: string;
  stateName?: string;
  countryId: string;
  countryName?: string;
}

interface DistrictData {
  districtId: string;
  districtName: string;
  stateId: string;
  stateName?: string;
  countryId: string;
  countryName?: string;
}

interface BlockData {
  blockId: string;
  blockName: string;
  districtId: string;
  districtName?: string;
  stateId: string;
  stateName?: string;
  countryId: string;
  countryName?: string;
}

interface LocalityData {
  localityId: string;
  localityName: string;
  cityId: string;
  cityName: string;
  zipcode: string;
  blockId: string;
  blockName: string;
  districtId: string;
  districtName?: string;
  stateId: string;
  stateName?: string;
  countryId: string;
  countryName?: string;
}

interface UpdateCity {
  cityId: string;
  cityName: string;
  stateId: string;
}

interface CityFormInputs {
  cityName: string;
  stateId: string;
}
