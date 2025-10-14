import Blogs from "./pages/Blogs";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import CreateBlog from "./pages/CreateBlog";
import ReadMore from "./pages/ReadMore";
import Dashboard from "./pages/Dashboard";
import EditBlog from "./components/EditBlog";
import About from "./pages/About"
import Contact from "./pages/Contact";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos"
import 'aos/dist/aos.css'
import { useEffect } from "react";
import "./App.css"

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, //animation duration - milliseconds
      once: true, //animation shoud happen once
      offset: 100, //offset from the original trigger point
      easing: 'ease-in-out'
    });
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="edit-blog/:id" element={<EditBlog />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route
            path="createblog"
            element={
              <ProtectedRoute>
                <CreateBlog />
              </ProtectedRoute>
            }
          />
          <Route
            path="blogs/:id"
            element={
              <ProtectedRoute>
                <ReadMore />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
