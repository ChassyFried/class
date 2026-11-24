import { useState } from "react";

export default function AddRecipe({ onClose, onAddRecipe }) {
    const [recipe, setRecipe] = useState({
        name: "",
        image: null,
        ingredients: "",
        directions: "",
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        setRecipe(prev => ({
            ...prev,
            [name]: name === "image" ? files[0] : value,
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        const saveRecipe = (imageData) => {
            const newRecipe = {
                ...recipe,
                image: imageData,
                ingredients: recipe.ingredients
                    .split("\n")
                    .filter(item => item.trim() !== ""),
            };

            onAddRecipe(newRecipe);
        };

        if (recipe.image) {
            const reader = new FileReader();

            reader.onloadend = () => {
                saveRecipe(reader.result);
            };

            reader.readAsDataURL(recipe.image);
        } else {
            saveRecipe("");
        }
    };

    return (
        <form id="addForm" onSubmit={handleSubmit}>
            <h2>Add Recipe</h2>

            <label>Recipe Name</label>
            <input
                type="text"
                name="name"
                value={recipe.name}
                onChange={handleChange}
                required
            />

            <label>Recipe Image</label>
            <input
                type="file"
                name="image"
                accept="public/recipes/*"
                onChange={handleChange}
            />

            <label>Ingredients</label>
            <textarea
                name="ingredients"
                value={recipe.ingredients}
                onChange={handleChange}
                placeholder="Enter each ingredient on a new line..."
                required
            />

            <label>Directions</label>
            <textarea
                name="directions"
                value={recipe.directions}
                onChange={handleChange}
                placeholder="Enter cooking directions..."
                required
            />

            <button id="submit" type="submit">Save Recipe</button>

            <button type="button" onClick={onClose}>
                Cancel
            </button>
        </form>
    );
}