import { useNavigate } from 'react-router-dom';

/**
 * Main Menu Screen
 * 
 * The starting line. Every journey to greatness begins here.
 * Clean, impactful, and ready to inspire.
 */

const MainMenu = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gridiron-green-900 via-gray-900 to-black">
      <div className="text-center space-y-8 px-4">
        {/* Logo/Title */}
        <div className="space-y-4">
          <h1 className="text-7xl font-bold text-gradient animate-fade-in">
            GRIDIRON LEGACY
          </h1>
          <p className="text-xl text-gray-300 italic">
            "Every legend starts with a single decision"
          </p>
        </div>

        {/* Main Menu Options */}
        <div className="space-y-4 pt-12">
          <button
            onClick={() => navigate('/create')}
            className="btn-primary w-80 text-xl py-4"
          >
            🏈 New Career
          </button>
          
          <button
            onClick={() => console.log('Load Career')}
            className="btn-secondary w-80 text-xl py-4"
          >
            📂 Load Career
          </button>
          
          <button
            onClick={() => console.log('Settings')}
            className="btn-secondary w-80 text-xl py-4"
          >
            ⚙️ Settings
          </button>
          
          <button
            onClick={() => console.log('Credits')}
            className="btn-secondary w-80 text-xl py-4"
          >
            ℹ️ About
          </button>
        </div>

        {/* Version Info */}
        <div className="pt-16 text-gray-500 text-sm">
          <p>Version 0.1.0 - Alpha Build</p>
          <p className="pt-2">Built with ❤️ by developers who believe football is more than just a game</p>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
