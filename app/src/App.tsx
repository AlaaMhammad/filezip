import { useState } from 'react';
import { Header } from './components/Header';
import { PdfCompressor } from './components/PdfCompressor';
import { PdfToImages } from './components/PdfToImages';
import { ImagesToPdf } from './components/ImagesToPdf';
import { ImageCompressor } from './components/ImageCompressor';
import { Separator } from './components/ui/separator';

export interface ImageFile {
  id: string;
  file: File;
  preview: string;
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* PDF Compressor Section */}
        <PdfCompressor />

        <Separator className="my-12" />

        {/* PDF to Images Section */}
        <PdfToImages />

        <Separator className="my-12" />

        {/* Image Compressor Section */}
        <ImageCompressor />

        <Separator className="my-12" />

        {/* Images to PDF Section */}
        <ImagesToPdf />
      </main>

      <footer className="mt-16 py-8 border-t border-gray-200 text-center text-gray-600">
        <p>جميع الحقوق محفوظة © 2025 - معالج ملفات PDF والصور</p>
        <p className="mt-2 text-sm">🔒 جميع العمليات تتم محلياً في متصفحك - نحن لا نحفظ أي ملفات</p>
      </footer>
    </div>
  );
}