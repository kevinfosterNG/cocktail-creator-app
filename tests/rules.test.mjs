import assert from 'node:assert/strict';
import test from 'node:test';
import { garnishes, ingredients, judge, nextRecipe, recipes } from '../rules.mjs';

test('the full menu uses every bottle and fits the three shelf categories', () => {
  const categories = ['Spirits', 'Liqueurs & aperitifs', 'Mixers'];
  const shelf = ingredients.map(item => item.id);
  assert.equal(new Set(shelf).size, shelf.length);
  assert.ok(recipes.length >= 20);
  assert.equal(new Set(recipes.map(recipe => recipe.name)).size, recipes.length);
  assert.deepEqual(new Set(recipes.flatMap(recipe => recipe.ingredients)), new Set(shelf));
  assert.deepEqual(new Set(ingredients.map(item => item.category)), new Set(categories));
  for (const category of categories) {
    assert.ok(ingredients.filter(item => item.category === category).length <= 10);
  }
});

test('every order can be filled from the shelf in any ingredient order', () => {
  const bottles = ingredients.map(item => item.id);
  const counter = garnishes.map(item => item.id);
  for (const recipe of recipes) {
    assert.ok(recipe.ingredients.every(id => bottles.includes(id)));
    assert.ok(counter.includes(recipe.garnish));
    assert.ok(['Shake', 'Stir', 'Build'].includes(recipe.technique));
    assert.ok(judge(recipe, [...recipe.ingredients].reverse(), recipe.garnish, recipe.technique).correct);
  }
});

test('each individual mismatch fails service and identifies a correction', () => {
  const recipe = recipes[0];
  for (const [bottles, garnish, technique, expected] of [
    [recipe.ingredients.slice(1), recipe.garnish, 'Shake', /Add Tequila/],
    [[...recipe.ingredients, 'rum'], recipe.garnish, 'Shake', /Remove White Rum/],
    [recipe.ingredients, 'orange-peel', 'Shake', /Garnish with Lime Wheel/],
    [recipe.ingredients, recipe.garnish, 'Build', /Choose Shake/],
  ]) {
    const result = judge(recipe, bottles, garnish, technique);
    assert.equal(result.correct, false);
    assert.match(result.feedback, expected);
  }
});

test('an empty serve gives all needed corrections', () => {
  const recipe = recipes[0];
  const result = judge(recipe, [], null, null);
  assert.equal(result.correct, false);
  for (const name of ['Tequila', 'Triple Sec', 'Lime Juice', 'Lime Wheel', 'Shake']) {
    assert.ok(result.feedback.includes(name));
  }
});

test('the next customer always requests a different catalog order', () => {
  assert.ok(recipes.includes(nextRecipe()));
  for (const previous of recipes) {
    for (const input of [previous, previous.name]) {
      const next = nextRecipe(input);
      assert.ok(recipes.includes(next));
      assert.notEqual(next.name, previous.name);
    }
  }
});
