import { useState } from "react";
import PageLoading from "src/components/PageLoading";
import { PrimaryHeading } from "src/components";
import { ApiEndpoints } from "src/config/apiEndpoints";
import { useApiRequest } from "src/hooks/useApiRequest";
import { __ } from "src/i18n";
import CodDisabledNotice from "src/pages/dashboard/CodDisabledNotice";
import FeaturesStatus from "src/pages/dashboard/FeaturesStatus";
import StoreStatusCard from "src/pages/dashboard/StoreStatusCard";
import type { Settings } from "src/types/settings";
import type { StoreStatus } from "src/types/status";

const Dashboard = () => {
  const [status, setStatus] = useState<StoreStatus>();
  const [settings, setSettings] = useState<Settings>();

  const { loading } = useApiRequest<StoreStatus>({
    url: ApiEndpoints.status,
    method: "GET",
    onSuccess: (response) => setStatus(response),
  });

  const { loading: settingsLoading } = useApiRequest<Settings>({
    url: ApiEndpoints.settings,
    method: "GET",
    onSuccess: (response) => setSettings(response),
  });

  if (loading || settingsLoading) return <PageLoading />;

  return (
    <>
      <PrimaryHeading title={__("Dashboard", "syncifyer-cod-manager")} />
      {status && !status?.cod?.enabled && (
        <div className="mb-4">
          <CodDisabledNotice settingsUrl={status?.cod?.settings ?? null} />
        </div>
      )}
      {status && <StoreStatusCard status={status} />}
      {settings && <FeaturesStatus settings={settings} />}
    </>
  );
};

export default Dashboard;
