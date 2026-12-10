import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { CvProvider } from "./components/Cv";
import Home from "./pages/Home";
import AmvettCaseStudy from "./pages/AmvettCaseStudy";
import AnalyticsCaseStudy from "./pages/AnalyticsCaseStudy";
import UatCaseStudy from "./pages/UatCaseStudy";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <CvProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="work/amvett" element={<AmvettCaseStudy />} />
            <Route
              path="work/recruitment-analytics"
              element={<AnalyticsCaseStudy />}
            />
            <Route
              path="work/user-acceptance-testing"
              element={<UatCaseStudy />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CvProvider>
    </BrowserRouter>
  );
}
