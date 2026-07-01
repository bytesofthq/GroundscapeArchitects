/**
 * Admin Layout — Sidebar navigation + Content area
 */

import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../redux/slices/authSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineTrophy } from 'react-icons/hi2';
import {
  HiOutlineViewGrid, HiOutlineOfficeBuilding, HiOutlineBriefcase,
  HiOutlineDocumentText, HiOutlineUserGroup, HiOutlineStar,
  HiOutlinePhotograph, HiOutlineQuestionMarkCircle,
  HiOutlineBriefcase as HiOutlineCareer, HiOutlineMail,
  HiOutlineCog, HiOutlineHome, HiOutlineMenu, HiOutlineColorSwatch,
  HiOutlineInformationCircle, HiOutlineNewspaper, HiOutlineCollection,
  HiOutlineTag, HiOutlineLogout, HiOutlineChevronLeft, HiOutlineX,
} from 'react-icons/hi';

const menuItems = [
  { label: 'Dashboard', path: '/admin', icon: HiOutlineViewGrid },
  { label: 'Hero Section', path: '/admin/hero', icon: HiOutlineHome },
  { label: 'Home Sections', path: '/admin/home-sections', icon: HiOutlineColorSwatch },
  { label: 'About Page', path: '/admin/about', icon: HiOutlineInformationCircle },
  { label: 'Projects', path: '/admin/projects', icon: HiOutlineOfficeBuilding },
  { label: 'Categories', path: '/admin/categories', icon: HiOutlineTag },
  { label: 'Services', path: '/admin/services', icon: HiOutlineBriefcase },
  { label: 'Blog Posts', path: '/admin/blogs', icon: HiOutlineDocumentText },
  { label: 'Team', path: '/admin/team', icon: HiOutlineUserGroup },
  { label: 'Testimonials', path: '/admin/testimonials', icon: HiOutlineStar },
  { label: 'Awards', path: '/admin/awards', icon: HiOutlineTrophy },
  { label: 'Gallery', path: '/admin/gallery', icon: HiOutlinePhotograph },
  { label: 'FAQ', path: '/admin/faq', icon: HiOutlineQuestionMarkCircle },
  { label: 'Careers', path: '/admin/careers', icon: HiOutlineCareer },
  { label: 'Contacts', path: '/admin/contacts', icon: HiOutlineMail },
  { label: 'Newsletter', path: '/admin/newsletter', icon: HiOutlineNewspaper },
  { label: 'Menus', path: '/admin/menus', icon: HiOutlineMenu },
  { label: 'Pages', path: '/admin/pages', icon: HiOutlineCollection },
  { label: 'Settings', path: '/admin/settings', icon: HiOutlineCog },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/admin/login');
  };

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-sm flex items-center justify-center">
            <span className="text-white font-heading font-bold text-sm">GA</span>
          </div>
          {sidebarOpen && (
            <span className="text-white font-heading text-sm font-semibold">Admin Panel</span>
          )}
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-gray-400 hover:text-white"
        >
          <HiOutlineX className="w-5 h-5" />
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`admin-sidebar-item ${isActive(item.path) ? 'active' : ''}`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center gap-3 px-2 mb-3">
          {user?.avatar?.url ? (
            <img
              src={user.avatar.url}
              alt={user?.name || 'Admin'}
              className="w-8 h-8 rounded-full object-cover border border-gray-700"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0">
              <span className="text-primary-300 text-xs font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || 'A'}
              </span>
            </div>
          )}
          {sidebarOpen && (
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.name}</p>
              <p className="text-gray-500 text-xs truncate">{user?.role}</p>
            </div>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="admin-sidebar-item text-red-400 hover:text-red-300 hover:bg-red-500/10 w-full"
        >
          <HiOutlineLogout className="w-5 h-5" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-200">
      {/* Desktop Sidebar */}
      <aside
        className={`admin-sidebar hidden lg:block transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <motion.aside
              className="absolute left-0 top-0 h-full w-64 bg-dark shadow-xl"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
            >
              <SidebarContent />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-dark-100 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between px-4 md:px-6 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary-500"
              >
                <HiOutlineMenu className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:block p-2 text-gray-600 dark:text-gray-300 hover:text-primary-500"
              >
                <HiOutlineChevronLeft className={`w-5 h-5 transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`} />
              </button>
              <h1 className="text-lg font-heading font-semibold text-gray-800 dark:text-white">
                {menuItems.find(item => isActive(item.path))?.label || 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                target="_blank"
                className="text-xs text-gray-500 hover:text-primary-500 transition-colors"
              >
                View Site ↗
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
