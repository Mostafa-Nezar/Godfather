import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components";
import Family from "./pages/Family";
import Home from "./pages/Home";
import Legacy from "./pages/Legacy";
import Sicily from "./pages/Sicily";
import Story from "./pages/Story";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/family" element={<Family />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="/sicily" element={<Sicily />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

