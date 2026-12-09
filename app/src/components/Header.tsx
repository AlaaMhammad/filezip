import { FileImage } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <FileImage className="size-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl">محول ومُضغط الملفات</h2>
              <p className="text-sm text-gray-600">PDF + صور</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}