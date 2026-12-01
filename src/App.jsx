import { Route, Routes } from "react-router-dom";
import content from "./data/content.json";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import MenuPage from "./pages/MenuPage";
import Promotions from "./pages/Promotions";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home content={content} />} />
        <Route path="about" element={<About />} />
        <Route path="menu" element={<MenuPage content={content} />} />
        <Route path="promotions" element={<Promotions content={content} />} />
        <Route path="contact" element={<Contact content={content} />} />
      </Route>
      <Route path="admin" element={<Admin content={content} />} />
    </Routes>
  );
}
