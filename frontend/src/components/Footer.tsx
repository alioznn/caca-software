import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <span className="text-2xl font-bold text-primary-600">CACA</span>
            </Link>
            <p className="text-gray-600 text-sm max-w-md">
              Modern, hızlı ve ölçeklenebilir full-stack web uygulamaları geliştiriyoruz. 
              En güncel teknolojilerle projelerinizi hayata geçirin.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Hızlı Linkler
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/#features" 
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors duration-200"
                >
                  Özellikler
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors duration-200"
                >
                  İletişim
                </Link>
              </li>
              <li>
                <a 
                  href="https://github.com/caca-software" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors duration-200"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              İletişim
            </h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-600">
                info@caca.dev
              </li>
              <li className="text-sm text-gray-600">
                +90 (555) 123-4567
              </li>
              <li className="text-sm text-gray-600">
                İstanbul, Türkiye
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              © {currentYear} CACA Software. Tüm hakları saklıdır.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a 
                href="#" 
                className="text-sm text-gray-500 hover:text-primary-600 transition-colors duration-200"
              >
                Gizlilik Politikası
              </a>
              <a 
                href="#" 
                className="text-sm text-gray-500 hover:text-primary-600 transition-colors duration-200"
              >
                Kullanım Şartları
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
