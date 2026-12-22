import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import RecordList from "./components/RecordList";
import ArticlePage from "./components/ArticlePage";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./components/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<RecordList projectsOnly />} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        <Route path="work" element={<Work />} />
        <Route path="writing" element={<RecordList />} />
        <Route path="guides" element={<Navigate to="/writing?type=guide" replace />} />
        <Route path="notes" element={<Navigate to="/writing?type=note" replace />} />
        <Route path="guides/:slug" element={<ArticlePage type="guide" />} />
        <Route path="notes/:slug" element={<ArticlePage type="note" />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
