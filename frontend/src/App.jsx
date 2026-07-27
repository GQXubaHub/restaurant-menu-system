import { useEffect, useState } from 'react';
import { fetchItems, fetchItem, rateItem } from './api.js';
import ItemCard from './components/ItemCard.jsx';
import ItemDetails from './components/ItemDetails.jsx';
import SearchBar from './components/SearchBar.jsx';

const categories = [
  { label: 'Dishes', value: 'dishes' },
  { label: 'Drinks', value: 'drinks' }
];

const featuredSlides = [
  {
    eyebrow: 'Tonight’s spotlight',
    title: 'Smoky spice meets starship comfort',
    description: 'Discover our chef’s favorite dishes, served with bold flavors and a cinematic presentation.',
    badge: 'Chef’s Pick',
    category: 'dishes',
    categoryLabel: 'Dishes',
    gradient: 'linear-gradient(135deg, rgba(17, 24, 39, 0.84) 0%, rgba(124, 58, 237, 0.78) 45%, rgba(245, 158, 11, 0.72) 100%)',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80'
  },
  {
    eyebrow: 'Cooling down',
    title: 'Fresh pours for every kind of evening',
    description: 'From sparkling mocktails to rich brews, our drinks menu is ready to impress.',
    badge: 'Signature Sips',
    category: 'drinks',
    categoryLabel: 'Drinks',
    gradient: 'linear-gradient(135deg, rgba(15, 118, 110, 0.84) 0%, rgba(37, 99, 235, 0.78) 55%, rgba(56, 189, 248, 0.72) 100%)',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=80'
  },
  {
    eyebrow: 'New on the menu',
    title: 'A little adventure in every bite',
    description: 'Browse the latest crowd-pleasers and find something unforgettable for your table.',
    badge: 'Popular Now',
    category: 'dishes',
    categoryLabel: 'Dishes',
    gradient: 'linear-gradient(135deg, rgba(124, 45, 18, 0.84) 0%, rgba(220, 38, 38, 0.78) 50%, rgba(251, 146, 60, 0.72) 100%)',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=80'
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('dishes');
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const loadItems = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await fetchItems(selectedCategory, search);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [selectedCategory, search]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % featuredSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const openDetails = async (itemId) => {
    setError('');
    try {
      const detail = await fetchItem(selectedCategory, itemId);
      setSelectedItem(detail);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRating = async (score) => {
    if (!selectedItem) return;
    try {
      const rating = await rateItem(selectedCategory, selectedItem.id, score);
      setSelectedItem({ ...selectedItem, rating });
      setItems((current) => current.map((item) => item.id === selectedItem.id ? { ...item, rating } : item));
    } catch (err) {
      setError(err.message);
    }
  };

  const currentSlide = featuredSlides[activeSlide];

  return (
    <div className="app-shell">
      <section className="hero-carousel" aria-label="Featured menu highlights">
        <div
          className="hero-slide"
          style={{
            backgroundImage: `${currentSlide.gradient}, url(${currentSlide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'normal, normal'
          }}
        >
          <div className="hero-slide-content">
            <p className="hero-eyebrow">{currentSlide.eyebrow}</p>
            <h2>{currentSlide.title}</h2>
            <p>{currentSlide.description}</p>
            <div className="hero-actions">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(currentSlide.category);
                  setSelectedItem(null);
                }}
              >
                Explore {currentSlide.categoryLabel}
              </button>
              <span className="hero-badge">{currentSlide.badge}</span>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <button type="button" className="hero-nav" onClick={() => setActiveSlide((current) => (current - 1 + featuredSlides.length) % featuredSlides.length)}>
            ←
          </button>

          <div className="hero-dots" aria-label="Carousel navigation">
            {featuredSlides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                className={index === activeSlide ? 'dot active' : 'dot'}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>

          <button type="button" className="hero-nav" onClick={() => setActiveSlide((current) => (current + 1) % featuredSlides.length)}>
            →
          </button>
        </div>
      </section>

      <div className="page-content">
        <header>
          <div>
            <h1>Mos Eisley Cantina</h1>
            <p>Explore Chalmun's menu, search dishes and drinks, and leave a rating.</p>
          </div>
          <div className="category-switcher">
            {categories.map((category) => (
              <button
                key={category.value}
                className={category.value === selectedCategory ? 'active' : ''}
                onClick={() => {
                  setSelectedCategory(category.value);
                  setSelectedItem(null);
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </header>

        <main>
          <div className="list-panel">
            <SearchBar value={search} onChange={setSearch} />
            {error && <div className="error-banner">{error}</div>}
            {isLoading ? (
              <div className="loading">Loading menu...</div>
            ) : (
              <div className="card-grid">
                {items.map((item) => (
                  <ItemCard key={item.id} item={item} onSelect={() => openDetails(item.id)} />
                ))}
              </div>
            )}
          </div>

          <div className="detail-panel">
            <ItemDetails item={selectedItem} onRate={handleRating} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
