import { CustomAlert } from "src/components";
import MaterialIcon from "src/components/MaterialIcon";
import { __ } from "src/i18n";

const CodDisabledNotice = ({ settingsUrl }: { settingsUrl: string | null }) => {
  return (
    <CustomAlert
      type="warning"
      title={__("Cash on delivery is turned off", "syncifyer-cod-manager")}
      action={
        settingsUrl && (
          <a
            href={settingsUrl}
            className="flex items-center gap-1 text-sm font-medium text-primary no-underline"
          >
            {__("Open payment settings", "syncifyer-cod-manager")}
            <MaterialIcon name="open_in_new" size={16} />
          </a>
        )
      }
    >
      {__(
        "Customers cannot choose cash on delivery until you enable it in WooCommerce payment settings.",
        "syncifyer-cod-manager",
      )}
    </CustomAlert>
  );
};

export default CodDisabledNotice;
