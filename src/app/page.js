"use client";
import { useState } from 'react';
import ArPage from '@/components/ArPage';
import EnPage from '@/components/EnPage';

export default function Home() {
  const [lang, setLang] = useState('ar');

  return (
    <main className="min-h-screen">
      {lang === 'ar' ? (
        <ArPage onSwitchLang={() => setLang('en')} />
      ) : (
        <EnPage onSwitchLang={() => setLang('ar')} />
      )}
    </main>
  );
}
