'use client';

import { clientInstance } from '@/config/http-request/client-instance';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    const beo = async () => {
      await clientInstance.get('home');
    };
    beo();
  }, []);

  return (
    <div className='grid min-h-screen grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-8 pb-20 font-sans sm:p-20'></div>
  );
}
