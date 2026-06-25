/**
 * App Component — Root application with routing
 */

import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { fetchSettings } from './redux/slices/settingsSlice';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Guard
import ProtectedRoute from './components/common/ProtectedRoute';

// Loading Component
import Loader from './components/common/Loader';

// Public Pages (lazy loaded)
const Home = lazy(() => import('./pages/public/Home'));
const About = lazy(() => import('./pages/public/About'));
const Projects = lazy(() => import('./pages/public/Projects'));
const ProjectDetails = lazy(() => import('./pages/public/ProjectDetails'));
const Services = lazy(() => import('./pages/public/Services'));
const ServiceDetails = lazy(() => import('./pages/public/ServiceDetails'));
const Blog = lazy(() => import('./pages/public/Blog'));
const BlogDetails = lazy(() => import('./pages/public/BlogDetails'));
const Team = lazy(() => import('./pages/public/Team'));
const Testimonials = lazy(() => import('./pages/public/Testimonials'));
const Awards = lazy(() => import('./pages/public/Awards'));
const Gallery = lazy(() => import('./pages/public/Gallery'));
const Career = lazy(() => import('./pages/public/Career'));
const FAQ = lazy(() => import('./pages/public/FAQ'));
const Contact = lazy(() => import('./pages/public/Contact'));
const DynamicPage = lazy(() => import('./pages/public/DynamicPage'));
const NotFound = lazy(() => import('./pages/public/NotFound'));

// Admin Pages (lazy loaded)
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ManageProjects = lazy(() => import('./pages/admin/ManageProjects'));
const ManageServices = lazy(() => import('./pages/admin/ManageServices'));
const ManageBlogs = lazy(() => import('./pages/admin/ManageBlogs'));
const ManageTeam = lazy(() => import('./pages/admin/ManageTeam'));
const ManageTestimonials = lazy(() => import('./pages/admin/ManageTestimonials'));
const ManageAwards = lazy(() => import('./pages/admin/ManageAwards'));
const ManageGallery = lazy(() => import('./pages/admin/ManageGallery'));
const ManageFAQ = lazy(() => import('./pages/admin/ManageFAQ'));
const ManageCareers = lazy(() => import('./pages/admin/ManageCareers'));
const ManageContacts = lazy(() => import('./pages/admin/ManageContacts'));
const ManageSettings = lazy(() => import('./pages/admin/ManageSettings'));
const ManageHero = lazy(() => import('./pages/admin/ManageHero'));
const ManageHomeSections = lazy(() => import('./pages/admin/ManageHomeSections'));
const ManageAbout = lazy(() => import('./pages/admin/ManageAbout'));
const ManageMenus = lazy(() => import('./pages/admin/ManageMenus'));
const ManageCategories = lazy(() => import('./pages/admin/ManageCategories'));
const ManagePages = lazy(() => import('./pages/admin/ManagePages'));
const ManageNewsletter = lazy(() => import('./pages/admin/ManageNewsletter'));

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1A1A1A',
            color: '#F5F5F0',
            borderRadius: '0',
            border: '1px solid #333',
          },
        }}
      />
      <Suspense fallback={<Loader />}>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetails />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />
            <Route path="/team" element={<Team />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/careers" element={<Career />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<DynamicPage />} />
            <Route path="/terms" element={<DynamicPage />} />
            <Route path="/page/:slug" element={<DynamicPage />} />
          </Route>

          {/* Admin Login (no layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Routes (protected) */}
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<ManageProjects />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="blogs" element={<ManageBlogs />} />
            <Route path="team" element={<ManageTeam />} />
            <Route path="testimonials" element={<ManageTestimonials />} />
            <Route path="awards" element={<ManageAwards />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="faq" element={<ManageFAQ />} />
            <Route path="careers" element={<ManageCareers />} />
            <Route path="contacts" element={<ManageContacts />} />
            <Route path="settings" element={<ManageSettings />} />
            <Route path="hero" element={<ManageHero />} />
            <Route path="home-sections" element={<ManageHomeSections />} />
            <Route path="about" element={<ManageAbout />} />
            <Route path="menus" element={<ManageMenus />} />
            <Route path="categories" element={<ManageCategories />} />
            <Route path="pages" element={<ManagePages />} />
            <Route path="newsletter" element={<ManageNewsletter />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
