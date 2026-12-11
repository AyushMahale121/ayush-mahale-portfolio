import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { CvProvider } from "./components/Cv";
import Home from "./pages/Home";
import AmvettCaseStudy from "./pages/AmvettCaseStudy";
import IcyCaseStudy from "./pages/IcyCaseStudy";
import RecruitmentAnalyticsCaseStudy from "./pages/RecruitmentAnalyticsCaseStudy";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <CvProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="work/amvett" element={<AmvettCaseStudy />} />
            <Route path="work/icy" element={<IcyCaseStudy />} />
            <Route
              path="work/recruitment-analytics"
              element={<RecruitmentAnalyticsCaseStudy />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CvProvider>
    </BrowserRouter>
  );
}
