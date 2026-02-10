import { ReactNode } from 'react';

/**
 * Game Layout Component
 * 
 * Provides consistent navigation and structure for in-game screens.
 * Like a good offensive line - you don't notice it, but it's essential.
 */

interface GameLayoutProps {
  children: ReactNode;
}

const GameLayout = ({ children }: GameLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Top Navigation Bar */}
      <nav className="bg-gray-800 border-b border-gray-700 px-6 py-3">
        <div className="container-game flex justify-between items-center">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-gradient">Gridiron Legacy</h1>
            <div className="flex gap-4 text-gray-400">
              <button className="hover:text-white transition">Career</button>
              <button className="hover:text-white transition">Stats</button>
              <button className="hover:text-white transition">Legacy</button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white transition">⚙️</button>
            <button className="text-gray-400 hover:text-white transition">💾</button>
            <button className="text-gray-400 hover:text-white transition">❓</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer (optional status bar) */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 px-6 py-2 text-sm text-gray-400">
        <div className="container-game flex justify-between">
          <span>Gridiron Legacy v0.1.0</span>
          <span>Auto-save enabled</span>
        </div>
      </div>
    </div>
  );
};

export default GameLayout;
