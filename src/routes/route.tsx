import { Navigate, Route, Routes } from "react-router-dom";
import PageLayout from "src/layouts/PageLayout";
import {
  CodFees,
  Dashboard,
  OrderConfirmation,
  RuleEdit,
  Rules,
  Settings,
} from "src/routes/index";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<PageLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="cod-fees" element={<CodFees />} />
        <Route path="rules" element={<Rules />} />
        <Route path="rules/create" element={<RuleEdit />} />
        <Route path="rules/edit/:ruleId" element={<RuleEdit />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
