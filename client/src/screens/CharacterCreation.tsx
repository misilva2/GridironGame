import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../store';
import { createPlayer } from '../store/slices/playerSlice';

/**
 * Character Creation Screen
 * 
 * This is where legends are born. Choose wisely - these decisions
 * will shape your entire journey from Friday Night Lights to the Hall of Fame.
 */

const POSITIONS = [
  { id: 'QB', name: 'Quarterback', description: 'The field general. All eyes on you.' },
  { id: 'RB', name: 'Running Back', description: 'Carry the team on your shoulders.' },
  { id: 'WR', name: 'Wide Receiver', description: 'Speed, hands, and route running. Be electric.' },
  { id: 'TE', name: 'Tight End', description: 'The ultimate weapon. Block and catch.' },
  { id: 'OL', name: 'Offensive Line', description: 'The unsung heroes. Protect and dominate.' },
  { id: 'DL', name: 'Defensive Line', description: 'Disrupt, destroy, dominate the trenches.' },
  { id: 'LB', name: 'Linebacker', description: 'The heart of the defense. Everywhere at once.' },
  { id: 'CB', name: 'Cornerback', description: 'Lock down receivers. Championship mentality.' },
  { id: 'SAF', name: 'Safety', description: 'The last line of defense. Smart and physical.' },
];

const CharacterCreation = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [position, setPosition] = useState('QB');
  const [hometown, setHometown] = useState('');

  const handleCreate = () => {
    if (!firstName || !lastName) {
      alert('Please enter your name');
      return;
    }

    dispatch(createPlayer({
      firstName,
      lastName,
      position,
      age: 14, // Starting as high school freshman
      currentLeague: 'high_school',
      yearInCareer: 0,
    }));

    navigate('/career');
  };

  const selectedPosition = POSITIONS.find(p => p.id === position);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gridiron-green-900 via-gray-900 to-black py-12">
      <div className="container-game">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gradient mb-4">
              Create Your Legacy
            </h1>
            <p className="text-gray-300 text-lg">
              Every Hall of Famer started somewhere. This is your beginning.
            </p>
          </div>

          {/* Creation Form */}
          <div className="game-card space-y-8">
            {/* Name Input */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-field-gold-400">Your Name</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2">First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Michael"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-gridiron-green-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Jordan"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-gridiron-green-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Position Selection */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-field-gold-400">Choose Your Position</h2>
              <p className="text-gray-400">This will determine your path and playstyle.</p>
              
              <div className="grid grid-cols-3 gap-3">
                {POSITIONS.map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => setPosition(pos.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      position === pos.id
                        ? 'border-gridiron-green-500 bg-gridiron-green-900 bg-opacity-30'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    <div className="font-bold text-lg">{pos.id}</div>
                    <div className="text-sm text-gray-400">{pos.name}</div>
                  </button>
                ))}
              </div>

              {selectedPosition && (
                <div className="stat-card">
                  <p className="text-gray-300 italic">"{selectedPosition.description}"</p>
                </div>
              )}
            </div>

            {/* Hometown */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-field-gold-400">Hometown</h2>
              <input
                type="text"
                value={hometown}
                onChange={(e) => setHometown(e.target.value)}
                placeholder="Dallas, Texas"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-gridiron-green-500 focus:outline-none"
              />
              <p className="text-sm text-gray-400">
                Where your story begins. This will affect your early career opportunities.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-8">
              <button
                onClick={() => navigate('/')}
                className="btn-secondary flex-1"
              >
                ← Back
              </button>
              <button
                onClick={handleCreate}
                className="btn-primary flex-1"
              >
                Begin Your Legacy →
              </button>
            </div>
          </div>

          {/* Motivational Quote */}
          <div className="text-center mt-12 text-gray-400 italic">
            <p>"The difference between a successful person and others is not a lack of strength,</p>
            <p>not a lack of knowledge, but rather a lack of will." - Vince Lombardi</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCreation;
