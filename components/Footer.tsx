'use client'

const Footer = () => {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex gap-6">
            <a 
              href="#" 
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube text-xl"></i>
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Twitter"
            >
              <i className="fab fa-twitter text-xl"></i>
            </a>
          </div>
          <p className="text-gray-500 text-sm text-center">
            © 2024 SD Bakti. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer