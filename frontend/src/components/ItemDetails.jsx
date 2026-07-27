import { useState } from 'react';

function ItemDetails({ item, onRate }) {
  const [score, setScore] = useState(5);
  const fallbackImage = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';

  const getImageUrl = (url, size) => {
    if (!url) return `${fallbackImage}&w=${size}`;
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}w=${size}&auto=format&fit=crop`;
  };

  if (!item) {
    return (
      <section className="details-empty">
        <h2>Select an item</h2>
        <p>Choose a dish or drink to see details and add your rating.</p>
      </section>
    );
  }

  return (
    <section className="details-card">
      <img
        src={getImageUrl(item.image_url, 900)}
        alt={item.name}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = getImageUrl(fallbackImage, 900);
        }}
      />
      <div className="details-body">
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <div className="details-meta">
          <span>R {item.price.toFixed(2)}</span>
          <span>{item.rating.average} ★ from {item.rating.count} reviews</span>
        </div>

        <div className="rate-panel">
          <label htmlFor="rating">Leave a rating</label>
          <select id="rating" value={score} onChange={(e) => setScore(Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>{value} star{value === 1 ? '' : 's'}</option>
            ))}
          </select>
          <button onClick={() => onRate(score)}>Submit rating</button>
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
