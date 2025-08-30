import { useLocation, matchPath } from "react-router-dom";
import Menu from "./Menu";
import Footer from "./Footer";

const WrapperContainer = ({ children }) => {
  const location = useLocation();

  const pathname = location?.pathname || '';

  const noNavOrFooterRoutes = ["/login", "/register"];

  const definedRoutes = [
    "/",
    "/about",
    "/services",
    "/careers",
    "/blog",
    "/faq",
    "/careers/job/:jobId", 
  ];

  const isKnownRoute = definedRoutes.some((route) =>
    matchPath({ path: route, exact: true }, pathname)
  );

  const ShowNavOrFooter = isKnownRoute && !noNavOrFooterRoutes.includes(pathname);

  return (
    <div className="2xl:container w-[100%] mx-auto h-auto min-h-[100vh] relative">
      {ShowNavOrFooter && <Menu />}
      {children}
      {ShowNavOrFooter && <Footer />}
    </div>
  );
};

export default WrapperContainer;
