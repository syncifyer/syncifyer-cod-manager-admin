import { CustomChip, FieldGrid, FormGroupWrapper, ReadOnlyField } from "src/components";
import { __ } from "src/i18n";
import type { StoreStatus } from "src/types/status";

const StoreStatusCard = ({ status }: { status?: StoreStatus | null }) => {
  return (
    <FormGroupWrapper
      icon="storefront"
      title={__("Store Details", "syncifyer-cod-manager")}
      description={__(
        "Your store setup that cash on delivery depends on.",
        "syncifyer-cod-manager",
      )}
    >
      <FieldGrid columns={3}>
        <ReadOnlyField
          label={__("Cash on delivery gateway", "syncifyer-cod-manager")}
          tooltip={__(
            "WooCommerce → Settings → Payments → Cash on delivery.",
            "syncifyer-cod-manager",
          )}
          value={
            status?.cod?.enabled ? (
              <CustomChip type="success">{__("Enabled", "syncifyer-cod-manager")}</CustomChip>
            ) : (
              <CustomChip type="error">{__("Disabled", "syncifyer-cod-manager")}</CustomChip>
            )
          }
        />
        <ReadOnlyField
          label={__("Checkout type", "syncifyer-cod-manager")}
          tooltip={__(
            "Fees and rules work with both the block and the classic checkout.",
            "syncifyer-cod-manager",
          )}
          value={
            status?.checkout_type === "block"
              ? __("Block checkout", "syncifyer-cod-manager")
              : __("Classic checkout", "syncifyer-cod-manager")
          }
        />
        <ReadOnlyField
          label={__("Store currency", "syncifyer-cod-manager")}
          value={status?.currency || "—"}
        />
        <ReadOnlyField
          label={__("High-performance order storage", "syncifyer-cod-manager")}
          value={
            status?.hpos_enabled
              ? __("Enabled", "syncifyer-cod-manager")
              : __("Disabled", "syncifyer-cod-manager")
          }
        />
        <ReadOnlyField
          label={__("WooCommerce version", "syncifyer-cod-manager")}
          value={status?.woocommerce_version || "—"}
        />
        <ReadOnlyField
          label={__("WordPress / PHP version", "syncifyer-cod-manager")}
          value={`${status?.wordpress_version || "—"} / ${status?.php_version || "—"}`}
        />
      </FieldGrid>
    </FormGroupWrapper>
  );
};

export default StoreStatusCard;
