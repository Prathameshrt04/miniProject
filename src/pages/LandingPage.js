import { useEffect } from 'react';
import { Home } from 'lucide-react';
import '../styles/LandingPage.css';

const LandingPage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="landing-page">
      {/* Header Section */}
      <div className="header-section">
        <img
          src="/college-logo.png"
          alt="College Logo"
          className="college-logo"
        />
        <h1 className="page-title">
          Welcome to HomeGenie <Home />
        </h1>
        <p className="page-subtitle animate-on-scroll">
          HomeGenie is a house price prediction tool built using linear regression. Upload your dataset, select variables, and predict house prices with ease!
        </p>
      </div>

      {/* Developers Section */}
      <div className="developers-section">
        <h2 className="section-title animate-on-scroll">
          Project <span className="text-purple-600">Developers</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Developer 1: Prathamesh Thorat */}
          <a
            href="https://www.linkedin.com/in/prathameshthorat07/"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-on-scroll opacity-0 translate-y-8">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-blue-500 shadow-md">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4E03AQG-1geeHYuOuQ/profile-displayphoto-shrink_400_400/B4EZRq99hkHMAg-/0/1736961416295?e=1748476800&v=beta&t=GKFE23AXczeuMvAA_6iSdGwT1kG1QvuqQVD8fK9QXCY"
                  alt="Prathamesh Thorat"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center">Prathamesh Thorat</h3>
              <p className="text-purple-600 text-center font-medium mt-1">Developer</p>
              <p className="text-gray-600 text-sm text-center mt-2">
                MSc Computer Science, Fergusson College
              </p>
            </div>
          </a>

          {/* Developer 2: Vasundhara Yadav */}
          <a
            href="https://www.linkedin.com/in/vasundhara-yadav-149410296/"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:scale-105 animate-on-scroll opacity-0 translate-y-8 delay-100">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-purple-500 shadow-md">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQGrcMUOkYDD_A/profile-displayphoto-shrink_800_800/B56ZY5q95PGUAc-/0/1744724288526?e=1750291200&v=beta&t=qxOCYpSgIVh5xb2WOmpy6w7Sk8ifSLGVgGZWMIfPD0g"
                  alt="Vasundhara Yadav"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center">Vasundhara Yadav</h3>
              <p className="text-purple-600 text-center font-medium mt-1">Developer</p>
              <p className="text-gray-600 text-sm text-center mt-2">
                MSc Computer Science, Fergusson College
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section animate-on-scroll">
        <h2 className="cta-title">
          Ready to Predict House Prices?
        </h2>
        <p className="cta-description">
          Get started with HomeGenie and explore the power of linear regression today.
        </p>
        <button
          onClick={() => window.location.href = '/predict'}
          className="cta-button"
        >
          Try Now
        </button>
      </div>

      {/* Global Styles for Animations */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
};

export default LandingPage;