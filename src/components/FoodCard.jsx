function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product

  return (
    <div className="food-card">
      {/* Product Image */}
      {image_small_url ? (
        <img src={image_small_url} alt={product_name || 'Product'} className="product-image" />
      ) : (
        <div className="product-image-placeholder">No Image</div>
      )}
      
      {/* Product Name */}
      <h3>{product_name ? product_name : 'Unknown Product'}</h3>
      
      {/* Brand */}
      {brands && <p className="brand"><strong>Brand:</strong> {brands}</p>}
      
      {/* Nutrition Information */}
      <div className="nutrition-info">
        {nutriments?.['energy-kcal_100g'] && (
          <p>
            <strong>Calories:</strong> {nutriments['energy-kcal_100g']} kcal/100g
          </p>
        )}
        {nutriments?.proteins_100g && (
          <p>
            <strong>Protein:</strong> {nutriments.proteins_100g}g/100g
          </p>
        )}
        {nutriments?.carbohydrates_100g && (
          <p>
            <strong>Carbs:</strong> {nutriments.carbohydrates_100g}g/100g
          </p>
        )}
        {nutriments?.fat_100g && (
          <p>
            <strong>Fat:</strong> {nutriments.fat_100g}g/100g
          </p>
        )}
      </div>
    </div>
  )
}

export default FoodCard
