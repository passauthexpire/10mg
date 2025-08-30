import { Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/helpers/SmoothScroll";
import { lazy } from "react";
import 'leaflet/dist/leaflet.css';

// Lazy loading the pages
const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Faq = lazy(() => import("@/pages/FAQ"));
const Page404 = lazy(() => import("@/pages/Page404"));
const Careers = lazy(() => import("@/pages/Careers"));
const Blog = lazy(() => import("@/pages/Blog"));
const JobDetails = lazy(() => import("@/components/career/JobDetails"));

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/careers/job/:jobId" element={<JobDetails />} />
        <Route path="/*" element={<Page404 />} />
      </Routes>
    </>
  );
}

export default App;
