export const ingredients = [
  { id: 'gin', name: 'Gin', category: 'Spirits' },
  { id: 'rum', name: 'White Rum', category: 'Spirits' },
  { id: 'tequila', name: 'Tequila', category: 'Spirits' },
  { id: 'vodka', name: 'Vodka', category: 'Spirits' },
  { id: 'bourbon', name: 'Bourbon', category: 'Spirits' },
  { id: 'cognac', name: 'Cognac', category: 'Spirits' },
  { id: 'dark-rum', name: 'Dark Rum', category: 'Spirits' },
  { id: 'rye', name: 'Rye Whiskey', category: 'Spirits' },
  { id: 'triple-sec', name: 'Triple Sec', category: 'Liqueurs & aperitifs' },
  { id: 'vermouth', name: 'Sweet Vermouth', category: 'Liqueurs & aperitifs' },
  { id: 'campari', name: 'Campari', category: 'Liqueurs & aperitifs' },
  { id: 'coffee-liqueur', name: 'Coffee Liqueur', category: 'Liqueurs & aperitifs' },
  { id: 'dry-vermouth', name: 'Dry Vermouth', category: 'Liqueurs & aperitifs' },
  { id: 'lillet-blanc', name: 'Lillet Blanc', category: 'Liqueurs & aperitifs' },
  { id: 'lime-juice', name: 'Lime Juice', category: 'Mixers' },
  { id: 'syrup', name: 'Simple Syrup', category: 'Mixers' },
  { id: 'tonic', name: 'Tonic Water', category: 'Mixers' },
  { id: 'soda', name: 'Soda Water', category: 'Mixers' },
  { id: 'lemon-juice', name: 'Lemon Juice', category: 'Mixers' },
  { id: 'ginger-beer', name: 'Ginger Beer', category: 'Mixers' },
  { id: 'bitters', name: 'Aromatic Bitters', category: 'Mixers' },
  { id: 'cranberry', name: 'Cranberry Juice', category: 'Mixers' },
  { id: 'cola', name: 'Cola', category: 'Mixers' },
  { id: 'grapefruit', name: 'Grapefruit Juice', category: 'Mixers' },
];

export const garnishes = [
  { id: 'lime-wheel', name: 'Lime Wheel' },
  { id: 'orange-peel', name: 'Orange Peel' },
  { id: 'lime-wedge', name: 'Lime Wedge' },
  { id: 'cocktail-cherry', name: 'Cocktail Cherry' },
  { id: 'green-olive', name: 'Green Olive' },
  { id: 'mint-sprig', name: 'Mint Sprig' },
  { id: 'lemon-twist', name: 'Lemon Twist' },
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
  {
    name: 'Moscow Mule',
    ingredients: ['vodka', 'ginger-beer', 'lime-juice'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Cuba Libre',
    ingredients: ['rum', 'cola', 'lime-juice'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Cosmopolitan',
    ingredients: ['vodka', 'triple-sec', 'lime-juice', 'cranberry'],
    garnish: 'orange-peel',
    technique: 'Shake',
  },
  {
    name: 'Kamikaze',
    ingredients: ['vodka', 'triple-sec', 'lime-juice'],
    garnish: 'lime-wheel',
    technique: 'Shake',
  },
  {
    name: 'Boulevardier',
    ingredients: ['bourbon', 'vermouth', 'campari'],
    garnish: 'orange-peel',
    technique: 'Stir',
  },
  {
    name: 'Old Fashioned',
    ingredients: ['bourbon', 'syrup', 'bitters'],
    garnish: 'orange-peel',
    technique: 'Stir',
  },
  {
    name: 'Whiskey Sour',
    ingredients: ['bourbon', 'lemon-juice', 'syrup'],
    garnish: 'orange-peel',
    technique: 'Shake',
  },
  {
    name: 'Sidecar',
    ingredients: ['cognac', 'triple-sec', 'lemon-juice'],
    garnish: 'orange-peel',
    technique: 'Shake',
  },
  {
    name: 'Gimlet',
    ingredients: ['gin', 'lime-juice', 'syrup'],
    garnish: 'lime-wheel',
    technique: 'Shake',
  },
  {
    name: 'Paloma',
    ingredients: ['tequila', 'grapefruit', 'lime-juice', 'soda'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Cape Codder',
    ingredients: ['vodka', 'cranberry'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Dark & Stormy',
    ingredients: ['dark-rum', 'ginger-beer', 'lime-juice'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Black Russian',
    ingredients: ['vodka', 'coffee-liqueur'],
    garnish: 'orange-peel',
    technique: 'Stir',
  },
  {
    name: 'White Lady',
    ingredients: ['gin', 'triple-sec', 'lemon-juice'],
    garnish: 'orange-peel',
    technique: 'Shake',
  },
  {
    name: 'Long Island Iced Tea',
    ingredients: ['vodka', 'rum', 'gin', 'tequila', 'triple-sec', 'lemon-juice', 'syrup', 'cola'],
    garnish: 'lime-wheel',
    technique: 'Build',
  },
  {
    name: 'Sea Breeze',
    ingredients: ['vodka', 'cranberry', 'grapefruit'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Batanga',
    ingredients: ['tequila', 'cola', 'lime-juice'],
    garnish: 'lime-wedge',
    technique: 'Build',
  },
  {
    name: 'Brandy Sour',
    ingredients: ['cognac', 'lemon-juice', 'syrup'],
    garnish: 'orange-peel',
    technique: 'Shake',
  },
  {
    name: 'Manhattan',
    ingredients: ['rye', 'vermouth', 'bitters'],
    garnish: 'cocktail-cherry',
    technique: 'Stir',
  },
  {
    name: 'Mint Julep',
    ingredients: ['bourbon', 'syrup'],
    garnish: 'mint-sprig',
    technique: 'Build',
  },
  {
    name: 'Classic Gin Martini',
    orderLine: 'A classic gin martini, please. Stir it and add an olive.',
    ingredients: ['gin', 'dry-vermouth'],
    garnish: 'green-olive',
    technique: 'Stir',
  },
  {
    name: 'Vodka Martini',
    orderLine: 'A vodka martini, please. Stir it and finish with an olive.',
    ingredients: ['vodka', 'dry-vermouth'],
    garnish: 'green-olive',
    technique: 'Stir',
  },
  {
    name: 'Bond-style Vodka Martini',
    orderLine: 'A vodka martini. Shaken, not stirred. With an olive.',
    ingredients: ['vodka', 'dry-vermouth'],
    garnish: 'green-olive',
    technique: 'Shake',
  },
  {
    name: 'Vesper',
    ingredients: ['gin', 'vodka', 'lillet-blanc'],
    garnish: 'lemon-twist',
    technique: 'Shake',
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
