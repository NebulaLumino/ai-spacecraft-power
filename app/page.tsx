'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are a spacecraft power systems engineer and solar physics expert. Generate a comprehensive spacecraft power budget and solar panel sizing calculation report based on the user's input. Cover:
1. Mission overview and orbital parameters
2. Power subsystem architecture (bus voltage, battery, regulation)
3. Load analysis (peak, average, eclipse vs daylight)
4. Solar panel sizing calculation (array area, cell efficiency, degradation)
5. Battery capacity calculation (depth of discharge, capacity margin)
6. Power budget table (subsystem by subsystem)
7. Solar irradiance model (Earth LEO, Lunar, Mars, interplanetary)
8. Temperature and degradation effects on solar array output
9. Redundancy and fault tolerance
10. Mass and volume estimates for power system
Format as a detailed technical report with calculations and tables.`;

export default function SpacecraftPowerPage() {
  const [mission, setMission] = useState('');
  const [orbit, setOrbit] = useState('leo');
  const [powerNeed, setPowerNeed] = useState('500');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!mission.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive spacecraft power budget and solar panel sizing calculation report.\n\nMission: ${mission}\nOrbital Environment: ${orbit}\nAverage Power Requirement: ${powerNeed} W\n\nProvide detailed power budget calculations, solar array sizing, and battery capacity analysis.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">⚡</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Spacecraft Power Budget & Solar Sizing Calculator
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered spacecraft power budget calculator, solar panel sizing, and battery capacity analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                Mission / Spacecraft Name
              </label>
              <input
                type="text"
                value={mission}
                onChange={e => setMission(e.target.value)}
                placeholder="e.g. Lunar Scout Orbiter, Mars Relay Satellite, ISS resupply"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                Orbital / Mission Environment
              </label>
              <select
                value={orbit}
                onChange={e => setOrbit(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              >
                <option value="leo">LEO (Low Earth Orbit) — 400-600km</option>
                <option value="sso">SSO (Sun-Synchronous Orbit)</option>
                <option value="geo">GEO (Geostationary Orbit)</option>
                <option value="lunar">Lunar Orbit / Surface</option>
                <option value="mars">Mars Orbit / Surface</option>
                <option value="interplanetary">Interplanetary (Cruise Phase)</option>
                <option value="outer">Outer Planets Mission</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                Average Power Requirement (Watts)
              </label>
              <select
                value={powerNeed}
                onChange={e => setPowerNeed(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition"
              >
                <option value="50">50W (CubeSat / Small)</option>
                <option value="200">200W (Small Satellite)</option>
                <option value="500">500W (Medium Satellite)</option>
                <option value="1000">1000W (Large Satellite)</option>
                <option value="2000">2000W (Station-keeping / Science)</option>
                <option value="5000">5000W (Large Platform)</option>
                <option value="10000">10000W (High Power / Human Rated)</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !mission.trim()}
              className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Calculating...' : '⚡ Calculate Power Budget'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">📄 Power Budget Report</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-2/3" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter your mission and power requirements to generate a complete power budget and solar array sizing analysis.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
