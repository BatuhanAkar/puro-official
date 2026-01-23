import React from 'react';

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, lastUpdated, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Üst Kısım (Hero gibi) */}
      <div className="bg-gradient-to-b from-[#F5F8FA] to-white pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-gray-500 font-medium">
            Son Güncelleme: {lastUpdated}
          </p>
        </div>
      </div>

      {/* İçerik Alanı */}
      <main className="max-w-4xl mx-auto px-6 pb-24">
        <article className="prose prose-slate prose-green max-w-none 
          prose-headings:text-gray-900 prose-headings:font-bold
          prose-p:text-gray-600 prose-p:leading-relaxed
          prose-li:text-gray-600
          prose-strong:text-gray-900
          prose-hr:border-gray-100">
          {children}
        </article>
      </main>
    </div>
  );
}