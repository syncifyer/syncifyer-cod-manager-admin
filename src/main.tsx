import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "src/App";
import { isEmbedded, ROOT_ELEMENT_ID } from "src/config/appConfig";
import "src/index.css";

const container = document.getElementById(ROOT_ELEMENT_ID);

if (container) {
  // Inside wp-admin the page URL is admin.php?page=syncifyer-cod, so routes live in the hash.
  const Router = isEmbedded ? HashRouter : BrowserRouter;

  createRoot(container).render(
    <StrictMode>
      <Router>
        <App />
      </Router>
    </StrictMode>,
  );
}
