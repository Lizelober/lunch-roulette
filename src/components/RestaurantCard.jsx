export default function RestaurantCard({
  name,
  emoji,
  count,
  onVote,
  onRemoveVote,
  onRemoveRestaurant,
}) {

  return (
    <div className="card">
        <span className="emoji">{emoji}</span>
        <h3>{name}</h3>
        <a href="#menu" className="menu-link">Menu</a>
        <p className="vote-count">{count === 0 ? "No votes yet" : `Votes: ${count}`}</p>
        {count >= 3 && <span className="hot">🔥 Popular</span>}
        <div className="vote-actions">
          <button className="vote-button" onClick={onVote}>Vote</button>
          <button className="remove-vote-button" onClick={onRemoveVote} disabled={count === 0}>
            Remove vote
          </button>
        </div>
        <button
          className="remove-restaurant-button"
          onClick={onRemoveRestaurant}
          type="button"
        >
          Remove restaurant
        </button>
    </div>
  )
}

