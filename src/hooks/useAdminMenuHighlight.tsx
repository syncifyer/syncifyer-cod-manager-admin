import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { appConfig } from "src/config/appConfig";

/**
 * Keeps the wp-admin "Syncifyer COD" submenu in sync with the current React route
 * (same as the reference project). Only used when embedded in wp-admin.
 */
export const useAdminMenuHighlight = () => {
  const location = useLocation();
  const slug = appConfig.menu_slug;

  useEffect(() => {
    // The Dashboard submenu uses the plain page URL; point it to its route.
    document
      .querySelectorAll<HTMLAnchorElement>(
        `#toplevel_page_${slug} ul a[href='admin.php?page=${slug}']`,
      )
      .forEach((link) => {
        link.href = `admin.php?page=${slug}#/dashboard`;
      });
  }, [slug]);

  useEffect(() => {
    const path = location.pathname.replace(/^\/+/, "") || "dashboard";
    const menuItems = document.querySelectorAll<HTMLLIElement>(`#toplevel_page_${slug} ul li`);

    menuItems.forEach((li) => {
      const href = li.querySelector("a")?.getAttribute("href") ?? "";
      li.classList.toggle("current", href.endsWith(`page=${slug}#/${path}`));
    });
  }, [location, slug]);
};
