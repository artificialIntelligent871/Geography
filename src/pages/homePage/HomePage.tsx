import useGetDashbaordStats from "@/features/api/dashboard/dashboard";
import { Globe, Map, Landmark, Layers, Building2, MapPin } from "lucide-react";

function HomePage() {
  const { data: dashboardStats, isLoading } = useGetDashbaordStats();

  const stats = [
    {
      title: "Country Count",
      count: dashboardStats?.data?.countryCount || 0,
      icon: Globe,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "State Count",
      count: dashboardStats?.data?.stateCount || 0,
      icon: Map,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "District Count",
      count: dashboardStats?.data?.districtCount || 0,
      icon: Landmark,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Block Count",
      count: dashboardStats?.data?.blockCount || 0,
      icon: Layers,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "City Count",
      count: dashboardStats?.data?.cityCount || 0,
      icon: Building2,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Locality Count",
      count: dashboardStats?.data?.localityCount || 0,
      icon: MapPin,
      color: "bg-red-100 text-red-600",
    },
  ];

  // useEffect(() => {
  //   async function fetchDriverWallet() {
  //     try {
  //       const response = await axios.post(
  //         "https://katchapp.in/katch_user/api/savaare/fetch_driver_wallet",
  //         new URLSearchParams({
  //           reference_id: "REF123456",
  //         }),
  //         {
  //           headers: {
  //             Authorization: `Bearer fc3a5eec95c91e0a8f5b83291d1cf65152c0ebc60d27e64b2a189c30ac9737e75826f43bbfd01a67a0f235fda751d55d89e7c87b4b4de245716d80b12875c507`,
  //             "Content-Type": "application/x-www-form-urlencoded",
  //           },
  //         }
  //       );
  //       console.log("Wallet Data:", response.data);
  //     } catch (err) {
  //       console.error("Error fetching driver wallet:", err);
  //     }
  //   }
  //   fetchDriverWallet();
  // }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        Dashboard Overview
      </h2>

      {isLoading ? (
        <div className="text-center text-lg text-gray-500">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between border hover:shadow-lg transition-all h-44"
              >
                <div>
                  <p className="text-xl text-gray-800 font-medium">
                    {item.title}
                  </p>
                  <p className="text-5xl font-bold text-primary mt-2">
                    {item.count}
                  </p>
                </div>
                <div
                  className={`rounded-full p-5 ${item.color} flex items-center justify-center`}
                >
                  <Icon className="w-9 h-9" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default HomePage;
