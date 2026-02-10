import { useAppSelector } from '../store';
import { selectPlayer } from '../store/slices/playerSlice';
import { selectCareer } from '../store/slices/careerSlice';

/**
 * Career Screen
 * 
 * The main hub of your football life. This is where you watch your
 * legend unfold week by week, year by year.
 */

const CareerScreen = () => {
  const player = useAppSelector(selectPlayer);
  const career = useAppSelector(selectCareer);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="container-game">
        {/* Player Header */}
        <div className="game-card mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gradient mb-2">
                {player.firstName} {player.lastName}
              </h1>
              <div className="flex gap-4 text-gray-400">
                <span>{player.position}</span>
                <span>•</span>
                <span>Age {player.age}</span>
                <span>•</span>
                <span>Year {player.yearInCareer}</span>
                {player.currentTeam && (
                  <>
                    <span>•</span>
                    <span>{player.currentTeam}</span>
                  </>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-5xl font-bold text-gridiron-green-400">
                {player.overallRating}
              </div>
              <div className="text-gray-400">Overall</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Player Stats */}
          <div className="col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="game-card">
              <h2 className="text-2xl font-bold text-field-gold-400 mb-4">Season Stats</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold text-gridiron-green-400">
                    {player.stats.passingYards?.toLocaleString() ?? 0}
                  </div>
                  <div className="text-gray-400">Passing Yards</div>
                </div>
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold text-gridiron-green-400">
                    {player.stats.passingTDs ?? 0}
                  </div>
                  <div className="text-gray-400">Touchdowns</div>
                </div>
                <div className="stat-card text-center">
                  <div className="text-3xl font-bold text-red-400">
                    {player.stats.interceptions ?? 0}
                  </div>
                  <div className="text-gray-400">Interceptions</div>
                </div>
              </div>
            </div>

            {/* Key Attributes */}
            <div className="game-card">
              <h2 className="text-2xl font-bold text-field-gold-400 mb-4">Attributes</h2>
              <div className="space-y-3">
                {Object.entries(player.attributes).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="text-gridiron-green-400 font-bold">{value}</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-gridiron-green-600 to-gridiron-green-400 h-2 rounded-full transition-all"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Actions & Info */}
          <div className="space-y-6">
            {/* Life Stats */}
            <div className="game-card">
              <h3 className="text-xl font-bold text-field-gold-400 mb-4">Life</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Health</span>
                    <span className="text-green-400">{player.health}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${player.health}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">Happiness</span>
                    <span className="text-yellow-400">{player.happiness}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{ width: `${player.happiness}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-700">
                  <div className="text-gray-400">Money</div>
                  <div className="text-2xl font-bold text-field-gold-400">
                    ${player.money.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="game-card">
              <h3 className="text-xl font-bold text-field-gold-400 mb-4">Actions</h3>
              <div className="space-y-2">
                <button className="btn-primary w-full">
                  ⏱️ Advance Week
                </button>
                <button className="btn-secondary w-full">
                  🏋️ Training
                </button>
                <button className="btn-secondary w-full">
                  📚 Film Study
                </button>
                <button className="btn-secondary w-full">
                  👥 Relationships
                </button>
              </div>
            </div>

            {/* Career Highlights */}
            <div className="game-card">
              <h3 className="text-xl font-bold text-field-gold-400 mb-4">Achievements</h3>
              <div className="text-center py-8 text-gray-500">
                <p>Start your journey to unlock achievements!</p>
                <p className="text-sm mt-2">{career.achievements.length} / 100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerScreen;
