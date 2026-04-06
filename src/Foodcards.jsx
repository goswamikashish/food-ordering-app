const Foodcard = ({ dish, onAdd }) => {
  return (
    <div className="card">
       <img src={dish.img} alt={dish.name} style={{ width: '200px' }} />
       <div className="card-info">
       <h3>{dish.name}</h3>
       <p className="price">₹{dish.price}</p>
       <button onClick={() => onAdd(dish)} className="add-btn">Add to Cart</button>
    </div>
    </div>
  );
};

export default Foodcard;