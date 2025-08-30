import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { I18nextProvider } from 'react-i18next';
import i18n from "./components/langConfig/i18n";
import CustomLoader from "./components/cards/CustomLoader";
import ErrorBoundary from "./components/helpers/Error";
import App from "./App.jsx";
import WrapperContainer from "./components/layouts/WrapperContainer.jsx";
import "./styles/index.css";
import LanguageProvider from "./contexts/LanguageContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <I18nextProvider i18n={i18n}>
        <LanguageProvider>
        <Router>
          <Suspense fallback={<CustomLoader />}>
            <WrapperContainer>
              <App />
            </WrapperContainer>
          </Suspense>
        </Router>
        </LanguageProvider>
      </I18nextProvider>
    </ErrorBoundary>
  </StrictMode>
);
