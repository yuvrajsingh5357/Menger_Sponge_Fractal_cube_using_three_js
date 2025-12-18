import { useMemo, useState } from "react";
import { Menu, X } from "lucide-react";

interface UIProps {
  iteration: number;
  setIteration: (iteration: number) => void;
}

function calculateCubeCount(iteration: number): number {
  if (iteration === 0) return 1;
  return Math.pow(20, iteration);
}

// Calculate surface area of Menger Sponge at iteration n
// Formula: Surface Area = 6 * (4/3)^n * S^2 where S = 1 meter
function calculateSurfaceArea(iteration: number): number {
  return 6 * Math.pow(4 / 3, iteration);
}

// Calculate remaining volume at iteration n
// Formula: Volume = (20/27)^n * S^3 where S = 1 meter cube
function calculateVolume(iteration: number): number {
  return Math.pow(20 / 27, iteration);
}

// Calculate density as remaining volume (more accurate term than density)
function calculateDensity(iteration: number): number {
  // Density = remaining volume / original volume
  // Since original volume = 1, density is just the remaining volume ratio
  return Math.pow(20 / 27, iteration);
}

const ITERATION_COLORS = [
  { color: "from-red-500 to-pink-500", label: "0" },
  { color: "from-orange-500 to-red-500", label: "1" },
  { color: "from-amber-500 to-orange-500", label: "2" },
  { color: "from-yellow-500 to-amber-500", label: "3" },
  { color: "from-lime-500 to-yellow-500", label: "4" },
  { color: "from-green-500 to-lime-500", label: "5" },
  { color: "from-cyan-500 to-green-500", label: "6" },
  { color: "from-blue-500 to-cyan-500", label: "7" },
  { color: "from-indigo-500 to-blue-500", label: "8" },
  { color: "from-purple-500 to-indigo-500", label: "9" },
  { color: "from-pink-500 to-purple-500", label: "10" },
];

export function UI({ iteration, setIteration }: UIProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cubeCount = useMemo(() => calculateCubeCount(iteration), [iteration]);

  const formattedCubeCount = useMemo(() => {
    if (cubeCount >= 1000000000000) {
      return (cubeCount / 1000000000000).toFixed(2) + "T";
    } else if (cubeCount >= 1000000000) {
      return (cubeCount / 1000000000).toFixed(2) + "B";
    } else if (cubeCount >= 1000000) {
      return (cubeCount / 1000000).toFixed(2) + "M";
    } else if (cubeCount >= 1000) {
      return (cubeCount / 1000).toFixed(1) + "K";
    }
    return cubeCount.toString();
  }, [cubeCount]);

  const surfaceArea = useMemo(
    () => calculateSurfaceArea(iteration),
    [iteration]
  );
  const volume = useMemo(() => calculateVolume(iteration), [iteration]);
  const density = useMemo(() => calculateDensity(iteration), [iteration]);

  const formattedSurfaceArea = useMemo(() => {
    if (surfaceArea < 0.001) return surfaceArea.toExponential(2) + " m²";
    if (surfaceArea < 1) return (surfaceArea * 1000).toFixed(2) + " mm²";
    return surfaceArea.toFixed(3) + " m²";
  }, [surfaceArea]);

  const formattedVolume = useMemo(() => {
    if (volume < 0.000001) return volume.toExponential(2) + " m³";
    if (volume < 0.001) return (volume * 1000000).toFixed(2) + " mm³";
    if (volume < 0.1) return (volume * 1000).toFixed(4) + " cm³";
    return volume.toFixed(6) + " m³";
  }, [volume]);

  const formattedDensity = useMemo(() => {
    const percentage = (density * 100).toFixed(3);
    return `${percentage}%`;
  }, [density]);

  const ControlsContent = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
          <span>🎨 Iteration Level</span>
          <span
            className={`bg-gradient-to-r ${ITERATION_COLORS[iteration].color} bg-clip-text text-transparent font-bold text-lg`}
          >
            {iteration}
          </span>
        </label>
        <div className="grid grid-cols-6 gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
            <button
              key={level}
              onClick={() => setIteration(level)}
              className={`
                py-2 rounded-lg font-bold transition-all duration-300 text-sm
                ${
                  iteration === level
                    ? `bg-gradient-to-r ${ITERATION_COLORS[level].color} text-white shadow-lg scale-110 shadow-purple-500/50`
                    : "bg-gray-700/50 text-gray-400 hover:bg-gray-600/70 hover:text-gray-300"
                }
              `}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-purple-500/20">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg p-3 border border-cyan-500/20">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
              Cubes
            </p>
            <p className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {formattedCubeCount}
            </p>
          </div>
          <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-lg p-3 border border-orange-500/20">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
              Dimension
            </p>
            <p className="text-xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
              2.727
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-lg p-3 border border-green-500/20">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
              Surface Area
            </p>
            <p className="text-lg font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {formattedSurfaceArea}
            </p>
          </div>
          <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 rounded-lg p-3 border border-red-500/20">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
              Remaining Volume
            </p>
            <p className="text-lg font-bold bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">
              {formattedVolume}
            </p>
          </div>

          <div className="col-span-2 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-lg p-3 border border-violet-500/20">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
              Density (% of Original Volume)
            </p>
            <p className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
              {formattedDensity}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Mobile Navbar */}
      <div className="md:hidden pointer-events-auto absolute top-0 left-0 right-0 p-4 z-50">
        <div className="bg-black/80 backdrop-blur-lg rounded-2xl p-4 text-white shadow-2xl border border-purple-500/20">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Menger Sponge
              </h1>
              <p className="text-purple-300 text-xs font-medium">
                3D Fractal Visualization
              </p>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 bg-purple-500/20 rounded-lg text-white hover:bg-purple-500/30 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="mt-4 animate-in slide-in-from-top-2 duration-200">
              <ControlsContent />
            </div>
          )}
        </div>
      </div>

      {/* Desktop Panel */}
      <div className="hidden md:block absolute top-4 left-4 pointer-events-auto">
        <div className="bg-black/80 backdrop-blur-lg rounded-2xl p-6 text-white shadow-2xl border border-purple-500/20 min-w-[360px]">
          <h1 className="text-3xl font-bold mb-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Menger Sponge
          </h1>
          <p className="text-purple-300 text-sm mb-4 font-medium">
            3D Fractal Visualization (1m³ cube)
          </p>

          <ControlsContent />
        </div>
      </div>

      <div className="absolute bottom-4 left-4 pointer-events-auto hidden md:block">
        <div className="bg-gradient-to-r from-purple-900/60 to-pink-900/60 backdrop-blur-sm rounded-lg px-4 py-2 text-white/80 text-sm border border-purple-500/30 font-medium">
          <p>🖱️ Drag to rotate • 🔍 Scroll to zoom • ⇧ Shift+drag to pan</p>
        </div>
      </div>

      <div className="absolute top-4 right-4 pointer-events-auto max-w-xs hidden md:block">
        <div className="bg-gradient-to-br from-indigo-900/70 to-purple-900/70 backdrop-blur-md rounded-lg p-4 text-white border border-indigo-500/30 shadow-xl">
          <h3 className="font-bold text-sm mb-2 bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
            ✨ About the Menger Sponge
          </h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            A 3D fractal created by recursively removing the center cube and
            face-center cubes from each iteration. As iterations increase, the
            surface area approaches infinity while the volume approaches zero.
            Higher iterations reveal stunning fractal patterns!
          </p>
        </div>
      </div>
    </div>
  );
}
