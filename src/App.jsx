import { useState, useEffect } from 'react';
import { units, convert } from './utils/converter';

function App() {
  const [category, setCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('meters');
  const [toUnit, setToUnit] = useState('kilometers');
  const [value, setValue] = useState(1);
  const [result, setResult] = useState(0.001);

  const categories = Object.keys(units);

  useEffect(() => {
    const availableUnits = Object.keys(units[category]);
    if (!availableUnits.includes(fromUnit)) {
      setFromUnit(availableUnits[0]);
    }
    if (!availableUnits.includes(toUnit)) {
      setToUnit(availableUnits[1] || availableUnits[0]);
    }
  }, [category]);

  useEffect(() => {
    const converted = convert(parseFloat(value) || 0, fromUnit, toUnit, category);
    setResult(converted);
  }, [value, fromUnit, toUnit, category]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-600 tracking-tight">
          Convertly
        </h1>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all capitalize"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From
              </label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all capitalize"
              >
                {Object.keys(units[category]).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To
              </label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all capitalize"
              >
                {Object.keys(units[category]).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Value
              </label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Enter value..."
              />
            </div>
            <div>
              <input
                type="range"
                min="0"
                max="1000"
                step="1"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>500</span>
                <span>1000</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-sm font-medium text-blue-600 mb-1 uppercase tracking-wider text-center">
              Result
            </p>
            <p className="text-4xl font-bold text-blue-900 text-center break-all">
              {Number.isFinite(result) ? result.toLocaleString(undefined, { maximumFractionDigits: 4 }) : '0'}
              <span className="text-lg ml-2 font-normal text-blue-500 capitalize">
                {toUnit}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
