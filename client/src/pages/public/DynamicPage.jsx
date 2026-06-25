/**
 * Dynamic Page — Standard renderer for database-managed pages (e.g. Privacy, Terms, Custom Pages)
 */

import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { FaArrowLeft } from 'react-icons/fa';
import api from '../../services/api';
import Loader from '../../components/common/Loader';

const DynamicPage = () => {
  const { slug: paramSlug } = useParams();
  const { pathname } = useLocation();
  const settings = useSelector((state) => state.settings.data);
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Resolve slug dynamically depending on route structure
  let resolvedSlug = paramSlug;
  if (pathname === '/privacy-policy') {
    resolvedSlug = 'privacy-policy';
  } else if (pathname === '/terms') {
    resolvedSlug = 'terms';
  }

  useEffect(() => {
    const fetchPageContent = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/pages/slug/${resolvedSlug}`);
        setPageData(data.data);
      } catch (err) {
        console.error('Error fetching dynamic page content:', err);
        setPageData(null);
      } finally {
        setLoading(false);
      }
    };
    if (resolvedSlug) {
      fetchPageContent();
    }
  }, [resolvedSlug]);

  if (loading) {
    return <Loader />;
  }

  if (!pageData || !pageData.isPublished) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-surface-light dark:bg-dark py-20 px-4 text-center">
        <h2 className="font-heading text-2xl uppercase text-primary-500 dark:text-white font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm mb-6 font-light">
          The page you are looking for may have been unpublished or removed by the firm administration.
        </p>
        <Link to="/" className="btn-primary btn-sm flex items-center gap-2">
          <FaArrowLeft /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageData.seoMeta?.title || `${pageData.title} | ${settings?.siteName || 'Groundscape Architects'}`}</title>
        <meta name="description" content={pageData.seoMeta?.description || `Information page about ${pageData.title}.`} />
        {pageData.seoMeta?.keywords && <meta name="keywords" content={pageData.seoMeta.keywords} />}
      </Helmet>

      {/* Page Hero Header */}
      <div className="relative h-[40vh] flex items-center justify-center bg-dark overflow-hidden">
        {pageData.bannerImage?.url ? (
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30" 
            style={{ backgroundImage: `url(${pageData.bannerImage.url})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-secondary-900 opacity-40" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white uppercase tracking-tight leading-tight">
            {pageData.title}
          </h1>
          <div className="w-16 h-0.5 bg-secondary-500 mx-auto mt-4" />
        </div>
      </div>

      {/* Page Content Panel */}
      <section className="py-20 md:py-24 bg-white dark:bg-dark text-gray-600 dark:text-gray-300">
        <div className="container-custom container-narrow">
          <div 
            className="prose prose-stone dark:prose-invert max-w-none leading-relaxed font-light text-sm sm:text-base space-y-6"
            dangerouslySetInnerHTML={{ __html: pageData.content }}
          />
        </div>
      </section>
    </>
  );
};

export default DynamicPage;
