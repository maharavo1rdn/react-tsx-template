import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/features/auth/AuthContext";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { appRoutes } from "@/routes/appRoutes";
import { DocumentTitleProvider } from "@/context/DocumentTitleContext";

const router = createBrowserRouter(appRoutes);

function App() {
  return (
    <DocumentTitleProvider>
      <ThemeProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ThemeProvider>
    </DocumentTitleProvider>
  );
}

export default App;
