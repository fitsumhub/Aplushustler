import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { Suspense, lazy } from 'react';
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import { DataProvider } from "@/context/DataContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";

// Lazy load pages for better performance
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const EarningApps = lazy(() => import("@/pages/EarningApps"));
const CategoryPage = lazy(() => import("@/pages/CategoryPage"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const Disclaimer = lazy(() => import("@/pages/Disclaimer"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminLogin = lazy(() => import("@/pages/AdminLogin"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <DataProvider>
        <TooltipProvider>
          <HelmetProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AnalyticsTracker />
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Admin login */}
                  <Route path="/admin/login" element={<AdminLogin />} />

                  {/* Admin routes (protected, no layout) */}
                  <Route
                    path="/admin/*"
                    element={
                      <ProtectedRoute>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Public routes */}
                  <Route path="/" element={<Layout><Home /></Layout>} />
                  <Route path="/search" element={<Layout><SearchPage /></Layout>} />
                  <Route path="/blog" element={<Layout><Blog /></Layout>} />
                  <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />
                  <Route path="/earning-apps" element={<Layout><EarningApps /></Layout>} />
                  <Route path="/online-jobs" element={<Layout><CategoryPage category="online-jobs" title="Online Jobs" description="Find legitimate online jobs and remote work opportunities in Ethiopia." /></Layout>} />
                  <Route path="/internet-tips" element={<Layout><CategoryPage category="internet-tips" title="Internet Tips" description="Save mobile data and browse smarter in Ethiopia." /></Layout>} />
                  <Route path="/crypto-guides" element={<Layout><CategoryPage category="crypto-guides" title="Crypto Guides" description="Learn cryptocurrency basics and trading tips for beginners." /></Layout>} />
                  <Route path="/about" element={<Layout><About /></Layout>} />
                  <Route path="/contact" element={<Layout><Contact /></Layout>} />
                  <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
                  <Route path="/terms" element={<Layout><Terms /></Layout>} />
                  <Route path="/disclaimer" element={<Layout><Disclaimer /></Layout>} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </HelmetProvider>
        </TooltipProvider>
      </DataProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
