export default function Recipe({
    recipe: { name, image, ingredients, directions }
}) {
    return (
        <div>
            <h2 id="name">{name}</h2>

            {image && (
                <img
                    id="picture"
                    src={
                        image.startsWith("data:")
                            ? image
                            : `/recipes/${image}`
                    }
                    alt={name}
                />
            )}

            <h5>Ingredients</h5>
            <ul id="ingredients">
                {ingredients?.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>

            <h5>Directions</h5>
            <p>{directions}</p>
        </div>
    );
}