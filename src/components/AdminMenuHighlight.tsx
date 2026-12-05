import { useAdminMenuHighlight } from "src/hooks/useAdminMenuHighlight";

/** Renders nothing; runs the wp-admin submenu highlight (embedded mode only). */
const AdminMenuHighlight = () => {
  useAdminMenuHighlight();
  return null;
};

export default AdminMenuHighlight;
