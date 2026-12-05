import AdminMenuHighlight from "src/components/AdminMenuHighlight";
import ErrorBoundary from "src/components/ErrorBoundary";
import { isEmbedded } from "src/config/appConfig";
import { SnackbarProvider } from "src/contexts/SnackbarContext";
import AppRoutes from "src/routes/route";

const App = () => {
  return (
    // Last safety net: if the layout itself crashes, show a message instead of a blank screen.
    <ErrorBoundary level="app">
      <SnackbarProvider>
        {isEmbedded && <AdminMenuHighlight />}
        <AppRoutes />
      </SnackbarProvider>
    </ErrorBoundary>
  );
};

export default App;
