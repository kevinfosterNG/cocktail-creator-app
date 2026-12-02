export const ingredients = [
  { id: 'gin', name: 'Gin' },
  { id: 'rum', name: 'White Rum' },
  { id: 'tequila', name: 'Tequila' },
  { id: 'triple-sec', name: 'Triple Sec' },
  { id: 'vermouth', name: 'Sweet Vermouth' },
  { id: 'campari', name: 'Campari' },
  { id: 'lime-juice', name: 'Lime Juice' },
  { id: 'syrup', name: 'Simple Syrup' },
  { id: 'tonic', name: 'Tonic Water' },
  { id: 'soda', name: 'Soda Water' },
];

export const garnishes = [
  { id: 'lime-wheel', name: 'Lime Wheel' },
  { id: 'orange-peel', name: 'Orange Peel' },
  { id: 'lime-wedge', name: 'Lime Wedge' },
];

export const recipes = [
  {
    name: 'Margarita',
    ingredients: ['tequila', 'triple-sec', 'lime-juice'],
    garnish: 'lime-wheel',
    technique: 'Shake',
  },
  {
    name: 'Negroni',
    ingredients: ['gin', 'vermouth', 'campari'],
    garnish: 'orange-peel',
    technique: 'Stir',
  },
  {
    name: 'Gin & Tonic',
    ingredients: ['gin', 'tonic'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Daiquiri',
    ingredients: ['rum', 'lime-juice', 'syrup'],
    garnish: 'lime-wheel',
    technique: 'Shake',
  },
  {
    name: 'Americano',
    ingredients: ['campari', 'vermouth', 'soda'],
    garnish: 'orange-peel',
    technique: 'Build',
  },
  {
    name: 'Gin Rickey',
    ingredients: ['gin', 'lime-juice', 'soda'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
];

const itemNames = new Map([...ingredients, ...garnishes].map(({ id, name }) => [id, name]));

function nameOf(id) {
  return itemNames.get(id) ?? id;
}

export function judge(recipe, selectedArray, garnish, technique) {
  const selected = new Set(selectedArray);
  const missing = recipe.ingredients.filter(id => !selected.has(id));
  const extras = [...selected].filter(id => !recipe.ingredients.includes(id));
  const corrections = [];
  if (missing.length) corrections.push('Add ' + missing.map(nameOf).join(', ') + '.');
  if (extras.length) corrections.push('Remove ' + extras.map(nameOf).join(', ') + '.');
  if (garnish !== recipe.garnish) corrections.push('Garnish with ' + nameOf(recipe.garnish) + '.');
  if (technique !== recipe.technique) corrections.push('Choose ' + recipe.technique + '.');
  return {
    correct: corrections.length === 0,
    feedback: corrections.join(' ') || 'Just what I ordered!',
  };
}

export function nextRecipe(previous) {
  const previousName = typeof previous === 'string' ? previous : previous?.name;
  const choices = recipes.filter(recipe => recipe.name !== previousName);
  return choices[Math.floor(Math.random() * choices.length)];
}
