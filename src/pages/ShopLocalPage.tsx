import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { convertPrices, money } from '@/lib/money';
import { ArrowLeft, Search, ShoppingBag, Store, Heart, Minus, Plus, Trash2, MapPin, UserRound, Package, Wrench, Car, Carrot, Hammer, Palette, Scissors, Shirt, Smartphone, Truck, type LucideIcon, ChevronDown, ChevronUp } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import PhotoSlideshow from '@/components/site/PhotoSlideshow';
import RequestForm from '@/components/site/RequestForm';
import Reviews from '@/components/site/Reviews';
import shopImage from '@/assets/images/home/shop-large.jpg';
import basketsImage from '@/assets/images/shop-local/baskets.jpg';
import collarImage from '@/assets/images/shop-local/collar.jpg';
import Footer from '@/components/Footer';
import { getShopListing, shopCategories, shopListings, type ShopListing } from '@/data/shopLocalData';
import './ShopLocalPage.css';

const PICKS = 8; // listings shown before "Show more"

interface CartItem { listing: ShopListing; quantity: number }

const heroPhotos = [
  { image: '/photos/craft-stall.jpg', alt: 'A craft stall on a Watamu street' },
  { image: shopImage, alt: 'Carvings, baskets and beadwork' },
  { image: basketsImage, alt: 'Handwoven baskets' },
  { image: collarImage, alt: 'A beaded collar' },
];

// A colour and a picture-sign for each category, so they are easy to tell apart.
const categoryLooks: Record<string, { icon: LucideIcon; colour: string }> = {
  'Food & Groceries': { icon: Carrot, colour: '#2F6B2F' },
  'Art & Crafts': { icon: Palette, colour: '#A2461F' },
  'Home & Repairs': { icon: Hammer, colour: '#0F5E6E' },
  Fashion: { icon: Shirt, colour: '#8A2F5B' },
  Electronics: { icon: Smartphone, colour: '#2D4A8A' },
  Beauty: { icon: Scissors, colour: '#6B3A86' },
  Transport: { icon: Car, colour: '#7A5410' },
  Automotive: { icon: Wrench, colour: '#8F2F2A' },
  Logistics: { icon: Truck, colour: '#3D4F5C' },
};

const ShopLocalPage = () => {
  const { pathname } = useLocation();
  const { view, slug } = useParams<{ view?: string; slug?: string }>();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'All' | 'Products' | 'Services' | 'Businesses'>('All');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('adventra-shop-cart');
      if (!saved) return [];
      return JSON.parse(saved).map((item: { id: string; quantity: number }) => ({
        listing: shopListings.find((listing) => listing.id === item.id),
        quantity: item.quantity,
      })).filter((item: CartItem) => item.listing?.kind === 'product');
    } catch { return []; }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('adventra-shop-wishlist') || '[]'); }
    catch { return []; }
  });
  const [ordered, setOrdered] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [allServices, setAllServices] = useState(false);
  // A new search or category starts short again.
  useEffect(() => { setShowAll(false); setAllServices(false); }, [category, query, tab]);

  useEffect(() => {
    if (view === 'products') setTab('Products');
    if (view === 'services') setTab('Services');
    if (view === 'businesses') setTab('Businesses');
  }, [view]);

  const saveCart = (next: CartItem[]) => {
    setCart(next);
    localStorage.setItem('adventra-shop-cart', JSON.stringify(next.map((item) => ({ id: item.listing.id, quantity: item.quantity }))));
  };

  const addToCart = (listing: ShopListing) => {
    const existing = cart.find((item) => item.listing.id === listing.id);
    if (existing) saveCart(cart.map((item) => item.listing.id === listing.id ? { ...item, quantity: item.quantity + 1 } : item));
    else saveCart([...cart, { listing, quantity: 1 }]);
  };

  const changeQuantity = (id: string, amount: number) => {
    saveCart(cart.map((item) => item.listing.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  };

  const removeItem = (id: string) => saveCart(cart.filter((item) => item.listing.id !== id));

  const toggleWishlist = (id: string) => {
    const next = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
    setWishlist(next);
    localStorage.setItem('adventra-shop-wishlist', JSON.stringify(next));
  };

  const filteredListings = useMemo(() => shopListings.filter((listing) => {
    const matchesTab = tab === 'All'
      || (tab === 'Products' && listing.kind === 'product')
      || (tab === 'Services' && listing.kind === 'service')
      || tab === 'Businesses';
    const matchesCategory = category === 'All' || listing.category === category;
    const needle = query.trim().toLowerCase();
    const matchesSearch = !needle || `${listing.name} ${listing.seller} ${listing.category} ${listing.description}`.toLowerCase().includes(needle);
    return matchesTab && matchesCategory && matchesSearch;
  }), [category, query, tab]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.listing.price || 0) * item.quantity, 0);

  const unpriced = cart.some((item) => !item.listing.price);

  const order = { Items: cart.map((item) => `${item.quantity} × ${item.listing.name} (${item.listing.seller})`).join('; '), Subtotal: `KES ${subtotal}${unpriced ? ' plus items to be priced' : ''}` };

  if (view === 'checkout') {
    return (
      <main id="adv-shop-local">
        <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>
        <section className="shop-checkout">
          <h1>Send your order</h1>
          <p>No payment is taken here. We confirm the price and delivery with you first.</p>
          {cart.length === 0 ? !ordered && <div className="shop-empty"><ShoppingBag size={36} /><h2>Your cart is empty</h2><Link to="/category/shops">Continue shopping</Link></div> : <div className="mt-7 max-w-xl">
            <aside><h2>Order summary</h2>{cart.map((item) => <div key={item.listing.id}><span>{item.quantity} × {item.listing.name}</span><b>{item.listing.price ? money(item.listing.price * item.quantity, 'KES') : 'Price on request'}</b></div>)}<p><span>Subtotal</span><b>{money(subtotal, 'KES')}</b></p>{unpriced && <p>Items without a price are not in this total.</p>}</aside>
          </div>}
        </section>
        <div className="px-[6vw] pb-16">
          {(cart.length > 0 || ordered) && <RequestForm title="Where should it go?" text="We’ll contact the sellers and come back with the full price." types={['order']} extra={order} once onSent={() => { setOrdered(true); saveCart([]); }} />}
        </div>
        <Footer />
      </main>
    );
  }

  if (view === 'cart') {
    return (
      <main id="adv-shop-local">
        <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>
        <section className="shop-cart-page">
          <h1>Your cart</h1>
          {cart.length === 0 ? <div className="shop-empty"><ShoppingBag size={36} /><h2>Your cart is empty</h2><Link to="/category/shops">Continue shopping</Link></div> : (
            <div className="shop-cart-grid">
              <div className="shop-cart-items">
                {Array.from(new Set(cart.map((item) => item.listing.seller))).map((seller) => (
                  <section key={seller}><h2>{seller}</h2>{cart.filter((item) => item.listing.seller === seller).map((item) => (
                    <article className="shop-cart-item" key={item.listing.id}><img src={item.listing.image} alt={item.listing.name} /><div><h3>{item.listing.name}</h3><p>{item.listing.kind === 'product' ? 'Product' : 'Service'}{item.listing.demo ? ' · Demo listing' : ''}</p><b>{item.listing.price ? money(item.listing.price, 'KES') : convertPrices(item.listing.priceLabel || 'Price on request')}</b></div><div className="shop-quantity"><button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(item.listing.id, -1)}><Minus size={16} /></button><span>{item.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(item.listing.id, 1)}><Plus size={16} /></button></div><button type="button" className="shop-remove" aria-label={`Remove ${item.listing.name}`} onClick={() => removeItem(item.listing.id)}><Trash2 size={18} /></button></article>
                  ))}</section>
                ))}
              </div>
              <aside className="shop-cart-summary"><p>Subtotal</p><strong>{money(subtotal, 'KES')}</strong><span>Delivery fees and taxes are not calculated.{unpriced ? ' Items without a price are not in this total.' : ''}</span><Link to="/category/shops/checkout">Continue to checkout</Link></aside>
            </div>
          )}
        </section>
        <Footer />
      </main>
    );
  }

  if (view === 'list') {
    return (
      <main id="adv-shop-local">
        <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>
        <div className="px-[6vw] py-12">
          <h1 className="font-display mb-8 text-[42px] leading-none sm:text-6xl">Sell with Shop Local</h1>
          <RequestForm title="List your business" text="Tell us what you sell or do, and we’ll help you set up its page." types={['business']} />
        </div>
        <Footer />
      </main>
    );
  }

  if (view === 'store' && slug) {
    const seller = shopListings.find((listing) => listing.seller.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === slug)?.seller;
    if (!seller) return <main id="adv-shop-local"><section className="shop-detail"><h1>Business not found</h1><Link to="/category/shops">Back to SHOP LOCAL</Link></section></main>;
    const listings = shopListings.filter((listing) => listing.seller === seller);
    return (
      <main id="adv-shop-local">
        <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>
        <section className="shop-storefront"><p className="shop-eyebrow">Local business storefront · Demo</p><h1>{seller}</h1><p>{listings[0].location}</p><div className="shop-storefront-grid">{listings.map((listing) => <article key={listing.id}><img src={listing.image} alt={listing.name} /><h3>{listing.name}</h3><p>{listing.price ? money(listing.price, 'KES') : convertPrices(listing.priceLabel ?? '')}</p><Link to={`/category/shops/detail/${listing.id}`}>View listing</Link></article>)}</div></section>
        <Footer />
      </main>
    );
  }

  if (slug && view) {
    const listing = getShopListing(slug);
    if (!listing) return <main id="adv-shop-local"><section className="shop-detail"><h1>Listing not found</h1><Link to="/category/shops">Back to SHOP LOCAL</Link></section></main>;
    return (
      <main id="adv-shop-local">
        <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>
        <section className="shop-detail">
          <div className="shop-detail-image"><img src={listing.image} alt={listing.name} />{listing.demo && <span>DEMO LISTING</span>}</div>
          <div className="shop-detail-info"><p className="shop-eyebrow">{listing.category}</p><h1>{listing.name}</h1><p className="shop-detail-seller"><Store size={16} /> {listing.seller}</p><p><MapPin size={16} /> {listing.location}</p><p className="shop-detail-description">{listing.description}</p>{listing.price ? <strong className="shop-detail-price">{money(listing.price, 'KES')}</strong> : <strong className="shop-detail-price">{convertPrices(listing.priceLabel ?? '')}</strong>}<div className="shop-detail-actions">{listing.kind === 'product' ? <><button type="button" onClick={() => addToCart(listing)}><ShoppingBag size={18} /> Add to cart</button><button type="button" className="shop-wishlist" aria-label="Add to wishlist" onClick={() => toggleWishlist(listing.id)}><Heart size={18} fill={wishlist.includes(listing.id) ? 'currentColor' : 'none'} /></button></> : <button type="button" onClick={() => document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' })}>{listing.category === 'Food & Groceries' ? 'Order groceries' : listing.id === 'car-rental' ? 'Rent a car' : listing.category === 'Transport' ? 'Request a ride' : listing.priceLabel === 'Request a quote' ? 'Request a quote' : listing.category === 'Logistics' ? 'Request delivery' : 'Contact provider'}</button>}</div></div>
        </section>
        <div className="px-[6vw] pb-16"><RequestForm title={`Ask about ${listing.name}`} text="We’ll check with the seller and come back to you." types={listing.kind === 'product' ? ['question'] : ['service', 'question']} about={{ path: `/category/shops/detail/${listing.id}`, name: listing.name }} /></div>
        <Reviews className="px-[6vw] pb-16" places={[{ subject: `/category/shops/detail/${listing.id}`, place: listing.name }]} />
        <Footer />
      </main>
    );
  }

  const picker = <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{shopCategories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>;
  const card = (listing: ShopListing) => listing.kind === 'service' ? <article className="shop-service-card" key={listing.id}><img src={listing.image} alt={listing.name} /><div><p>{listing.category}</p><h3>{listing.name}</h3><p>{listing.description}</p><span><MapPin size={14} /> {listing.location}</span><strong>{convertPrices(listing.priceLabel ?? '')}</strong><Link to={`/category/shops/detail/${listing.id}`}>{listing.category === 'Food & Groceries' ? 'Order' : listing.id === 'car-rental' ? 'Rent a car' : listing.category === 'Transport' ? 'Request ride' : listing.category === 'Logistics' ? 'Request delivery' : listing.priceLabel === 'Request a quote' ? 'Request quote' : 'Contact'}</Link></div></article> : <article className="shop-product-card" key={listing.id}><button type="button" className="shop-heart" aria-label="Toggle wishlist" onClick={() => toggleWishlist(listing.id)}><Heart size={17} fill={wishlist.includes(listing.id) ? 'currentColor' : 'none'} /></button><Link to={`/category/shops/detail/${listing.id}`}><img src={listing.image} alt={listing.name} /></Link><div><p>{listing.category}</p><h3>{listing.name}</h3><span><Store size={14} /> {listing.seller}</span><strong>{listing.price ? money(listing.price, 'KES') : convertPrices(listing.priceLabel ?? '')}</strong><button type="button" onClick={() => addToCart(listing)}><ShoppingBag size={17} /> Add to cart</button></div></article>;
  const shelf = (id: string, title: string, items: ShopListing[], all: boolean, setAll: (value: boolean) => void, choose: boolean, empty: string, first = PICKS) => (
    <section id={id} className="shop-results">
      <div className="shop-section-heading"><div><p className="shop-eyebrow">{category === 'All' ? 'Around Watamu' : category}</p><h2>{title}</h2></div>{choose && picker}</div>
      {items.length ? <div className="shop-product-grid">{(all ? items : items.slice(0, first)).map(card)}</div> : <p>{empty}</p>}
      {items.length > first && <button type="button" aria-expanded={all} onClick={() => { if (all) document.getElementById(id)?.scrollIntoView(); setAll(!all); }} className="mx-auto mt-8 flex min-h-12 items-center gap-2 rounded-full border border-navy/40 px-7 font-bold text-navy hover:border-navy">{all ? 'Show less' : 'Show more'}{all ? <ChevronUp size={20} aria-hidden="true" /> : <ChevronDown size={20} aria-hidden="true" />}</button>}
    </section>
  );
  const products = filteredListings.filter((listing) => listing.kind === 'product');
  const services = filteredListings.filter((listing) => listing.kind === 'service');
  const businesses = Array.from(new Set(shopListings.map((listing) => listing.seller))).map((seller) => {
    const listing = shopListings.find((item) => item.seller === seller)!;
    return { seller, listing };
  });

  return (
    <main id="adv-shop-local">
      <SiteHeader><Link to="/category/shops/cart" aria-label={`Cart, ${cartCount} items`} className="shop-cart"><ShoppingBag size={21} /><b>{cartCount}</b></Link></SiteHeader>

      <section className="shop-hero"><PhotoSlideshow slides={heroPhotos} className="absolute inset-0" /><div><p className="shop-eyebrow">Adventra marketplace</p><h1>Buy it from someone nearby</h1><p>Carvings, beadwork, repairs and rides from the people of Watamu.</p><div className="shop-search"><Search size={20} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try basket, plumber or taxi" /><button type="button" onClick={() => document.getElementById('shop-results')?.scrollIntoView({ behavior: 'smooth' })}>Search</button></div><div className="shop-tabs">{(['All', 'Products', 'Services', 'Businesses'] as const).map((item) => <button type="button" key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div></div></section>


      <section className="shop-categories"><div className="shop-section-heading"><div><p className="shop-eyebrow">Browse locally</p><h2>Shop by category</h2></div><button type="button" onClick={() => setCategory('All')}>View all categories</button></div><div className="shop-category-grid">{shopCategories.map((item) => {
        const { icon: Icon, colour } = categoryLooks[item.name] ?? { icon: Package, colour: '#0F5E6E' };
        const count = shopListings.filter((listing) => listing.category === item.name).length;
        return <button type="button" key={item.name} aria-pressed={category === item.name} style={{ background: colour }} onClick={() => { setCategory(item.name); setTab(item.kind === 'service' ? 'Services' : item.kind === 'product' ? 'Products' : 'Businesses'); document.getElementById('shop-results')?.scrollIntoView({ behavior: 'smooth' }); }}><Icon className="shop-category-mark" aria-hidden="true" /><span><Icon size={26} aria-hidden="true" /></span><h3>{item.name}</h3><p>{item.description}</p><b>{count ? `${count} ${count === 1 ? 'listing' : 'listings'}` : 'Coming soon'} →</b></button>;
      })}</div></section>

      {tab === 'Businesses' ? <section id="shop-results" className="shop-results"><div className="shop-section-heading"><div><p className="shop-eyebrow">Around Watamu</p><h2>Businesses</h2></div>{picker}</div><div className="shop-business-grid">{businesses.map(({ seller, listing }) => { const sellerSlug = seller.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return <article className="shop-business-card" key={seller}><img src={listing.image} alt={`${seller} storefront`} /><div><p>{listing.category}</p><h3>{seller}</h3><span><MapPin size={14} /> {listing.location}</span><Link to={`/category/shops/store/${sellerSlug}`}>View storefront</Link></div></article>; })}</div></section> : <>
        {tab !== 'Services' && shelf('shop-results', 'Local picks', products, showAll, setShowAll, true, services.length ? 'No products here. See Local Services below.' : 'No products match. Try another search or category.')}
        {tab !== 'Products' && (services.length > 0 || tab === 'Services') && shelf(tab === 'Services' ? 'shop-results' : 'shop-services', 'Local Services', services, allServices, setAllServices, tab === 'Services', 'No services match. Try another search or category.', 4)}
      </>}


      <section className="shop-maker"><div><p className="shop-eyebrow">Featured local makers</p><h2>Made by the coast</h2><p>Discover wood carvings, beadwork, paintings and handcrafted pieces rooted in Kenyan coastal and heritage craft.</p><button type="button" onClick={() => { setCategory('Art & Crafts'); setTab('Products'); document.getElementById('shop-results')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore crafts</button></div><div className="shop-maker-images"><img src={shopListings.find((item) => item.id === 'wooden-elephant')?.image} alt="Wooden elephant craft demonstration" /><img src={shopListings.find((item) => item.id === 'maasai-collar')?.image} alt="Maasai beaded craft demonstration" /></div></section>

      <section className="shop-seller"><div><Store size={30} /><h2>Sell with Shop Local</h2><p>Local businesses, makers and independent professionals can create a product or service listing.</p></div><Link to="/category/shops/list">List your business</Link></section>
      <Footer />
    </main>
  );
};

export default ShopLocalPage;
