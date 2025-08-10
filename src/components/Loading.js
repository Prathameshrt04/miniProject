import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import '../styles/Loading.css';

const Loading = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation on mount
    setIsVisible(true);
  }, []);

  return (
    <div className="loading-overlay">
      <div className={`loading-content ${isVisible ? 'visible' : 'hidden'}`}>
        {/* Spinner */}
        <Loader2 size={48} className="loader-icon" />
        {/* Text */}
        <p className="loading-text">Building Model, Please Wait...</p>
      </div>
    </div>
  );
};

export default Loading;