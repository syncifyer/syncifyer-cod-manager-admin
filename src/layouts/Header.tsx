import { NavLink } from "react-router-dom";
import { isEmbedded } from "src/config/appConfig";
import { syncifyerLogo } from "src/config/globalAssets";
import { useNavigationMenu } from "src/config/navigations";
import { useSaveBarSlot } from "src/contexts/SaveBarSlotContext";
import { __ } from "src/i18n";

/**
 * Full-width white navigation bar (like WooCommerce's own admin pages), sticky at the top, 44px:
 * Syncifyer logo + "Syncifyer / COD Manager", then the tabs (active tab: blue text + underline).
 * Inside wp-admin it sticks right below the WordPress admin bar.
 * When a form has unsaved changes, SaveBar is rendered into the slot and covers this bar.
 */
const Header = () => {
  const navigationMenu = useNavigationMenu();
  const { setSlot } = useSaveBarSlot();

  return (
    <header
      className={`sticky z-[9990] w-full border-0 border-b border-solid border-divider bg-white ${
        isEmbedded ? "top-[var(--wp-admin--admin-bar--height,32px)]" : "top-0"
      }`}
    >
      <nav
        aria-label={__("Syncifyer COD Manager", "syncifyer-cod-manager")}
        className="mx-auto flex h-11 w-[90%] items-stretch"
      >
        <span className="me-5 flex items-center gap-2">
          <img src={syncifyerLogo} alt="" width={29} height={25} className="block" />
          <span className="flex flex-col leading-[1.1]">
            <span className="text-sm font-semibold text-content-heading">
              {__("Syncifyer", "syncifyer-cod-manager")}
            </span>
            <span className="text-[10.5px] text-content-muted">
              {__("COD Manager", "syncifyer-cod-manager")}
            </span>
          </span>
        </span>
        <ul className="m-0 flex list-none flex-wrap items-stretch p-0">
          {navigationMenu.map((item) => (
            <li key={item.href} className="m-0 flex">
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center border-0 border-y-[3px] border-solid border-transparent px-3 text-[13.5px] no-underline transition-colors hover:text-primary focus:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
                    isActive ? "border-b-primary font-semibold text-primary" : "text-content"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* SaveBar portal target: covers the navigation while there are unsaved changes. */}
      <div ref={setSlot} className="absolute inset-0 empty:hidden" />
    </header>
  );
};

export default Header;
