import { Link } from "react-router-dom";
import { CustomChip, FieldGrid, FormGroupWrapper, ReadOnlyField } from "src/components";
import { __ } from "src/i18n";
import type { Settings } from "src/types/settings";

interface FeatureStatus {
  key: string;
  label: string;
  enabled: boolean;
  /** Page where the feature is switched on/off. */
  href: string;
}

/** Which features are on. Each feature's switch lives on its own page. */
const FeaturesStatus = ({ settings }: { settings?: Partial<Settings> | null }) => {
  const features: FeatureStatus[] = [
    { key: "fee", label: __("COD fees", "syncifyer-cod-manager"), enabled: !!settings?.fee?.enabled, href: "/cod-fees" },
    { key: "rules", label: __("COD rules", "syncifyer-cod-manager"), enabled: !!settings?.rules?.enabled, href: "/rules" },
    {
      key: "confirmation",
      label: __("Order confirmation", "syncifyer-cod-manager"),
      enabled: !!settings?.confirmation?.enabled,
      href: "/order-confirmation",
    },
  ];

  return (
    <FormGroupWrapper
      icon="extension"
      title={__("Features", "syncifyer-cod-manager")}
      description={__(
        "Which features are turned on. Click a feature to change it.",
        "syncifyer-cod-manager",
      )}
    >
      <FieldGrid columns={3}>
        {features.map((feature) => (
          <ReadOnlyField
            key={feature.key}
            label={feature.label}
            value={
              <Link to={feature.href} className="no-underline">
                {feature.enabled ? (
                  <CustomChip type="success">{__("On", "syncifyer-cod-manager")}</CustomChip>
                ) : (
                  <CustomChip>{__("Off", "syncifyer-cod-manager")}</CustomChip>
                )}
              </Link>
            }
          />
        ))}
      </FieldGrid>
    </FormGroupWrapper>
  );
};

export default FeaturesStatus;
