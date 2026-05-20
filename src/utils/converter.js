export const units = {
  length: {
    meters: 1,
    kilometers: 1000,
    miles: 1609.34,
    inches: 0.0254,
    feet: 0.3048,
  },
  weight: {
    grams: 1,
    kilograms: 1000,
    pounds: 453.592,
    ounces: 28.3495,
  },
  temperature: {
    celsius: 'C',
    fahrenheit: 'F',
    kelvin: 'K',
  },
};

export const convert = (value, from, to, category) => {
  if (category === 'temperature') {
    let celsius;
    if (from === 'celsius') celsius = value;
    else if (from === 'fahrenheit') celsius = (value - 32) * (5 / 9);
    else if (from === 'kelvin') celsius = value - 273.15;

    if (to === 'celsius') return celsius;
    else if (to === 'fahrenheit') return celsius * (9 / 5) + 32;
    else if (to === 'kelvin') return celsius + 273.15;
  }

  const categoryUnits = units[category];
  if (!categoryUnits) return value;

  const valueInBase = value * categoryUnits[from];
  return valueInBase / categoryUnits[to];
};
