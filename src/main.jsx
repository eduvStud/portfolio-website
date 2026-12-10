import React, { useCallback, useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import BlogPage from "./pages/blog";
import ContactPage from "./pages/contact";
import HomePage from "./pages/homepage";
import AboutPage from "./pages/about";
import PartnersPage from "./pages/partners";
import ProjectsPage from "./pages/projects";
import RouteTransitionOverlay from "./transition";
import { routeTransitionConfig } from "./transition.content";
import { ContentProvider } from "./content-store";
import PostPage from "./pages/post";
import ProjectPage from "./pages/project";
import AdminPage from "./pages/admin";
import LoginPage from "./pages/login";

const AnimatedRoutes = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  const pendingLocationRef = useRef(location);
  const displayedLocationRef = useRef(location);
  const runningRef = useRef(false);
  const transitionRequestedRef = useRef(false);
  const mountedRef = useRef(true);
  const [displayedLocation, setDisplayedLocation] = useState(location);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const scrollToLocation = () => {
      if (displayedLocation.hash) {
        const target = document.getElementById(displayedLocation.hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    window.requestAnimationFrame(scrollToLocation);
  }, [displayedLocation]);

  const runTransition = useCallback(async () => {
    if (runningRef.current) return;
    if (
      pendingLocationRef.current.pathname === displayedLocationRef.current.pathname &&
      pendingLocationRef.current.search === displayedLocationRef.current.search &&
      pendingLocationRef.current.hash === displayedLocationRef.current.hash
    ) return;

    if (!overlayRef.current?.play) {
      if (!mountedRef.current) return;
      displayedLocationRef.current = pendingLocationRef.current;
      setDisplayedLocation(pendingLocationRef.current);
      return;
    }

    runningRef.current = true;
    await overlayRef.current.play(async () => {
      if (!mountedRef.current) return;
      displayedLocationRef.current = pendingLocationRef.current;
      setDisplayedLocation(pendingLocationRef.current);
    });
    runningRef.current = false;

    if (
      mountedRef.current &&
      (pendingLocationRef.current.pathname !== displayedLocationRef.current.pathname ||
        pendingLocationRef.current.search !== displayedLocationRef.current.search ||
        pendingLocationRef.current.hash !== displayedLocationRef.current.hash)
    ) {
      runTransition();
    }
  }, []);

  useEffect(() => {
    pendingLocationRef.current = location;
    if (transitionRequestedRef.current) {
      transitionRequestedRef.current = false;
      runTransition();
    } else {
      displayedLocationRef.current = location;
      setDisplayedLocation(location);
    }
  }, [location, runTransition]);

  useEffect(() => {
    const handleNavigation = (event) => {
      const target = new URL(event.detail.to, window.location.origin);
      if (
        target.pathname === location.pathname &&
        target.search === location.search &&
        target.hash === location.hash
      ) {
        return;
      }

      transitionRequestedRef.current = true;
      navigate(event.detail.to);
    };

    window.addEventListener("portfolio:navigate-with-transition", handleNavigation);
    return () => {
      window.removeEventListener("portfolio:navigate-with-transition", handleNavigation);
    };
  }, [location.hash, location.pathname, location.search, navigate]);

  return (
    <>
      <Routes location={displayedLocation} key={`${displayedLocation.pathname}${displayedLocation.hash}`}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<PostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <RouteTransitionOverlay ref={overlayRef} {...routeTransitionConfig} />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ContentProvider>
      <BrowserRouter>
        {import.meta.env.PROD &&
          !["localhost", "127.0.0.1"].includes(window.location.hostname) && <Analytics />}
        <AnimatedRoutes />
      </BrowserRouter>
    </ContentProvider>
  </React.StrictMode>
);