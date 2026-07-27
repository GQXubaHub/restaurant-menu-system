function ItemCard({ item, onSelect }) {
  const fallbackImage = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80';

  const getImageUrl = (url, size) => {
    if (!url) return `${fallbackImage}&w=${size}`;
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}w=${size}&auto=format&fit=crop`;
  };

  return (
    <article className="item-card" onClick={onSelect}>
      <img
        src={getImageUrl(item.image_url, 400)}
        alt={item.name}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = getImageUrl(fallbackImage, 400);
        }}
      />
      <div className="item-card-body">
        <div className="item-card-heading">
          <h2>{item.name}</h2>
          <span>R {item.price.toFixed(2)}</span>
        </div>
        <p>{item.description}</p>
        <div className="item-card-footer">
          <span>{item.rating.count} reviews</span>
          <strong>{item.rating.average} ★</strong>
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
