import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";
import AppRoutes from "./routes";
import AuthProvider from "./features/auth/AuthProvider";
import { SidebarThemeProvider } from "./features/auth/SidebarThemeProvider";
import { Toaster } from "sonner";
import { BreadcrumbProvider } from "@/features/context/BreadcrumbContext";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SidebarThemeProvider>
          <BreadcrumbProvider>
            <AppRoutes />
          </BreadcrumbProvider>
          <Toaster richColors position="bottom-right" />
        </SidebarThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
