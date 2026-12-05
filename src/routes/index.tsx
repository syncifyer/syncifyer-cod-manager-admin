import React from "react";

export const Dashboard = React.lazy(() => import("src/pages/dashboard/Dashboard"));
export const CodFees = React.lazy(() => import("src/pages/cod-fees/CodFees"));
export const Rules = React.lazy(() => import("src/pages/rules/Rules"));
export const RuleEdit = React.lazy(() => import("src/pages/rules/RuleEdit"));
export const OrderConfirmation = React.lazy(
  () => import("src/pages/order-confirmation/OrderConfirmation"),
);
export const Settings = React.lazy(() => import("src/pages/settings/Settings"));
