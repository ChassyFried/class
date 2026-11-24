
import './App.css';
import Header from './Header';
import NoRecipe from './NoRecipe';
import Recipe from './Recipe';
import AddRecipe from './AddRecipe';
import { useState, useEffect } from 'react';

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const savedRecipes = localStorage.getItem("recipes");

    if (savedRecipes) {
      setRecipes(JSON.parse(savedRecipes));
    } else {
      fetch("/recipes/recipes.json")
        .then(response => response.json())
        .then(result => {
          setRecipes(result.recipes);
          localStorage.setItem("recipes", JSON.stringify(result.recipes));
        });
    }
  }, []);

  const handleAddRecipe = (newRecipe) => {
    const updatedRecipes = [...recipes, newRecipe];

    setRecipes(updatedRecipes);
    localStorage.setItem("recipes", JSON.stringify(updatedRecipes));

    setSelectedRecipe(String(updatedRecipes.length - 1));
    setShowForm(false);
  };


  return (
    <>
      <Header />

      {showForm ? (
        <AddRecipe
          onClose={() => setShowForm(false)}
          onAddRecipe={handleAddRecipe}
        />
      ) : (
        <>
          {selectedRecipe === '' ? (
            <NoRecipe />
          ) : (
            <Recipe
              recipe={recipes[Number(selectedRecipe)] ?? {}}
            />
          )}

          <select
            id="recipes"
            value={selectedRecipe}
            onChange={e => setSelectedRecipe(e.target.value)}
          >
            <option value="" disabled>
              Select a recipe
            </option>

            {recipes.map((r, index) => (
              <option key={r.id ?? index} value={index}>
                {r.name}
              </option>
            ))}
          </select>

          <button
            id="addButton"
            onClick={() => setShowForm(true)}
          >
            Add Recipe
          </button>
        </>
      )}
    </>
  );
}