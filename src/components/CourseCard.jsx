function CourseCard({ title, duration, fee, image, addToCart }) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <div className="card-content">
        <h2>{title}</h2>
        <p><strong>Duration:</strong> {duration} hrs</p>
        <p><strong>Fee:</strong> Rs {fee}</p>

        <button className="add-btn" onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
