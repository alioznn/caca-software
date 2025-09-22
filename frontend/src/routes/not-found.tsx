import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Sayfa Bulunamadı
          </h2>
          <p className="text-gray-600 mb-8">
            Aradığınız sayfa mevcut değil veya taşınmış olabilir. 
            Ana sayfaya dönmek için aşağıdaki butonları kullanabilirsiniz.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center w-full"
          >
            <Home className="mr-2 w-4 h-4" />
            Ana Sayfaya Dön
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="btn-secondary inline-flex items-center justify-center w-full"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Geri Git
          </button>
        </div>
        
        <div className="mt-8 text-sm text-gray-500">
          <p>
            Sorun devam ederse{' '}
            <Link to="/contact" className="text-primary-600 hover:text-primary-700">
              bizimle iletişime geçin
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
