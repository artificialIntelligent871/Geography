export const baseUrl = import.meta.env.VITE_API_BASE;
export const filePathBaseURL = import.meta.env.VITE_FILE_BASE_URL;

const Urls = {
  loginSendOtp: () => `${baseUrl}/admin/auth/login`,
  loginVerifyOtp: () => `${baseUrl}/admin/auth/verify-otp`,

  dashbaordStats: () => `${baseUrl}/dashboard/get`,

  getCountryList: () => `${baseUrl}/country/get`,
  addCountry: () => `${baseUrl}/country/create`,
  updateCountry: () => `${baseUrl}/country/update`,
  deleteCountry: (id: string) => `${baseUrl}/country/delete/${id}`,
  dropdownCountry: () => `${baseUrl}/country/get-all`,
  // dropdownCountry: () => `https://katchapp.in/katch_user/api/savaare/fetch_driver_wallet`,

  getStateList: () => `${baseUrl}/state/get`,
  addState: () => `${baseUrl}/state/create`,
  updateState: () => `${baseUrl}/state/update`,
  deleteState: (id: string) => `${baseUrl}/state/delete/${id}`,
  dropdownState: () => `${baseUrl}/state/get-all`,

  getDistrictList: () => `${baseUrl}/district/get`,
  addDistrict: () => `${baseUrl}/district/create`,
  updateDistrict: () => `${baseUrl}/district/update`,
  deleteDistrict: (id: string) => `${baseUrl}/district/delete/${id}`,
  dropdownDistrict: () => `${baseUrl}/district/get-all`,

  getBlockList: () => `${baseUrl}/block/get`,
  addBlock: () => `${baseUrl}/block/create`,
  updateBlock: () => `${baseUrl}/block/update`,
  deleteBlock: (id: string) => `${baseUrl}/block/delete/${id}`,
  dropdownBlock: () => `${baseUrl}/block/get-all`,

  getCityList: () => `${baseUrl}/city/get`,
  addCity: () => `${baseUrl}/city/create`,
  updateCity: () => `${baseUrl}/city/update`,
  deleteCity: (id: string) => `${baseUrl}/city/delete/${id}`,
  dropdownCity: () => `${baseUrl}/city/get-all`,

  getLocalityList: () => `${baseUrl}/locality/get`,
  addLocality: () => `${baseUrl}/locality/create`,
  updateLocality: () => `${baseUrl}/locality/update`,
  deleteLocality: (id: string) => `${baseUrl}/locality/delete/${id}`,
  dropdownLocality: () => `${baseUrl}/locality/get-all`,
};

export default Urls;
