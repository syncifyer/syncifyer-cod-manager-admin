import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "src/components/ErrorBoundary";
import PageLoading from "src/components/PageLoading";
import { SaveBarSlotProvider } from "src/contexts/SaveBarSlotContext";
import Header from "src/layouts/Header";

/** Same structure as the reference: sticky full-width nav bar, content at 90% width. */
const PageLayout = () => {
  const location = useLocation();

  return (
    <SaveBarSlotProvider>
      <div className="syncod-layout flex flex-col">
        <Header />
        <main className="mx-auto w-[90%] py-6">
          {/* A crash in one page keeps the nav working; changing page clears the error. */}
          <ErrorBoundary level="page" resetKey={location?.pathname}>
            <Suspense fallback={<PageLoading />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </SaveBarSlotProvider>
  );
};

export default PageLayout;
