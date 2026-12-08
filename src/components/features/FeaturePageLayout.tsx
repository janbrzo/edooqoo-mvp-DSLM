import React, { useEffect, useLayoutEffect } from 'react';
import PublicWorkflowNav from '@/components/public/PublicWorkflowNav';
import { PageSeo } from '@/components/seo/PageSeo';

interface FeaturePageLayoutProps {
  title: string;
  metaDescription: string;
  path?: string;
  jsonLd?: Record<string, unknown>[];
  children: React.ReactNode;
}

const FeaturePageLayout: React.FC<FeaturePageLayoutProps> = ({ title, metaDescription, path, jsonLd, children }) => {
  useLayoutEffect(() => {
    if (!path) return;
    // Remove static fallbacks in this mounted layout so Helmet owns route tags.
    // Restore those fallbacks on exit so legacy feature pages keep their behavior.
    const fallbackTags = Array.from(document.head.querySelectorAll<HTMLMetaElement>(
      'meta[name="description"]:not([data-rh]), meta[property^="og:"]:not([data-rh]), meta[name^="twitter:"]:not([data-rh])',
    ));
    fallbackTags.forEach(tag => tag.remove());
    return () => {
      fallbackTags.forEach(tag => {
        const name = tag.getAttribute('name');
        const property = tag.getAttribute('property');
        const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
        if (!tag.isConnected && !document.head.querySelector(selector)) document.head.appendChild(tag);
      });
    };
  }, [path]);

  useEffect(() => {
    if (path) return;
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', metaDescription);
    else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = metaDescription;
      document.head.appendChild(m);
    }
  }, [title, metaDescription, path]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path, title]);

  return (
    <div className="min-h-screen bg-background">
      {path && <PageSeo title={title} description={metaDescription} path={path} jsonLd={jsonLd} />}
      <PublicWorkflowNav />
      <main>{children}</main>
    </div>
  );
};

export default FeaturePageLayout;
