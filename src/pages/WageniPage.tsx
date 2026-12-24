import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bath, BedDouble, Heart, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import Footer from '@/components/Footer';
import { venues } from '@/data/watamuData';

const WageniPage = () => {
  const properties = venues.filter((venue) => venue.category === 'realestate');
  const [area, setArea] = useState('');
  const [stayType, setStayType] = useState<'Long term' | 'Short stay'>('Long term');
  const [budget, setBudget] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);

  const filteredProperties = useMemo(() => properties.filter((property) => {
    const areaMatches = !area || `${property.name} ${property.subCategory ?? ''}`.toLowerCase().includes(area.toLowerCase());
    const budgetMatches = !budget || property.priceRange === budget;
    return areaMatches && budgetMatches;
  }), [area, budget, properties]);

  const selectedProperty = properties.find((property) => property.id === selectedId);

  const toggleSaved = (id: string) => {
    setSaved((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-[#1F2933]">
      <header className="border-b border-[#E7E1D6] bg-white">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link to="/" className="text-lg font-bold tracking-[0.18em] text-[#0F6E6E]">ADVENTRA</Link>
          <nav aria-label="Wageni">
            <Link to="/" className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#0F6E6E]">
              <ArrowLeft size={18} /> Back to Adventra
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative min-h-[360px] overflow-hidden sm:min-h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=85&w=1800"
          alt="Coastal home in Watamu"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#073B4C]/90 via-[#073B4C]/40 to-transparent" />
        <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Wageni homes</p>
          <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-tight text-white sm:text-[48px]">
            Find a place in Watamu.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/90">
            Explore homes, villas and short stays in the Wageni section of Adventra.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 max-w-[1200px] px-4 pb-16 sm:px-6">
        <div className="rounded-[12px] bg-white p-4 shadow-[0_12px_32px_rgba(31,41,51,.12)] sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
            <label>
              <span className="mb-1 block text-xs font-semibold text-[#5F6B76]">Area or property</span>
              <span className="relative block">
                <Search className="absolute bottom-3 left-3 text-[#0F6E6E]" size={18} />
                <input
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  placeholder="Watamu, apartment..."
                  className="min-h-12 w-full rounded-[8px] border border-[#D8D1C5] pl-10 pr-3 text-sm outline-none focus:border-[#0F6E6E]"
                />
              </span>
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold text-[#5F6B76]">Stay</span>
              <select
                value={stayType}
                onChange={(event) => setStayType(event.target.value as 'Long term' | 'Short stay')}
                className="min-h-12 w-full rounded-[8px] border border-[#D8D1C5] px-3 text-sm outline-none focus:border-[#0F6E6E]"
              >
                <option>Long term</option>
                <option>Short stay</option>
              </select>
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold text-[#5F6B76]">Budget</span>
              <select
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="min-h-12 w-full rounded-[8px] border border-[#D8D1C5] px-3 text-sm outline-none focus:border-[#0F6E6E]"
              >
                <option value="">Any price</option>
                <option value="Budget">Budget</option>
                <option value="Mid">Mid-range</option>
                <option value="Premium">Premium</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => document.getElementById('wageni-results')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-auto min-h-12 rounded-full bg-[#D9573B] px-6 text-sm font-semibold text-white"
            >
              Search
            </button>
          </div>
        </div>

        <div id="wageni-results" className="mt-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#0F6E6E]">Available listings</p>
            <h2 className="mt-1 text-2xl font-semibold">Explore Wageni</h2>
          </div>
          <span className="hidden min-h-11 items-center gap-2 rounded-full border border-[#D8D1C5] px-4 text-sm font-semibold sm:flex">
            <SlidersHorizontal size={16} /> Filters
          </span>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="mt-6 rounded-[12px] border border-[#D8D1C5] bg-white p-8 text-center">
            <h3 className="text-xl font-semibold">No places match</h3>
            <button
              type="button"
              onClick={() => { setArea(''); setBudget(''); }}
              className="mt-4 min-h-11 rounded-full border border-[#0F6E6E] px-5 text-sm font-semibold text-[#0F6E6E]"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProperties.map((property) => (
              <article key={property.id} className="overflow-hidden rounded-[12px] bg-white shadow-[0_8px_24px_rgba(31,41,51,.08)]">
                <div className="relative aspect-[4/3]">
                  <button type="button" onClick={() => setSelectedId(property.id)} className="h-full w-full" aria-label={`View ${property.name}`}>
                    <img src={property.image} alt={`${property.name} property listing`} loading="lazy" className="h-full w-full object-cover" />
                  </button>
                  <button
                    type="button"
                    aria-label={saved.includes(property.id) ? `Remove ${property.name} from favourites` : `Save ${property.name}`}
                    onClick={() => toggleSaved(property.id)}
                    className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-[#1F2933] shadow"
                  >
                    <Heart size={19} fill={saved.includes(property.id) ? '#D9573B' : 'none'} className={saved.includes(property.id) ? 'text-[#D9573B]' : ''} />
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1F2933]">Demo listing</span>
                </div>
                <div className="p-4">
                  <p className="text-sm text-[#5F6B76]"><MapPin className="mr-1 inline" size={15} />Watamu</p>
                  <h3 className="mt-1 text-lg font-semibold">{property.name}</h3>
                  <p className="mt-2 text-sm text-[#5F6B76]">{property.subCategory ?? 'Property type pending'}</p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <p className="font-semibold text-[#0F6E6E]">Price on request</p>
                    <button type="button" onClick={() => setSelectedId(property.id)} className="min-h-11 rounded-full border border-[#0F6E6E] px-4 pt-3 text-sm font-semibold text-[#0F6E6E]">View</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedProperty && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center bg-[#073B4C]/50 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={selectedProperty.name}>
          <div className="max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-t-[12px] bg-white sm:rounded-[12px]">
            <div className="relative h-72 sm:h-96">
              <img src={selectedProperty.image} alt={`${selectedProperty.name} property`} className="h-full w-full object-cover" />
              <button type="button" aria-label="Close property details" onClick={() => setSelectedId(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#1F2933] shadow">
                <X size={20} />
              </button>
              <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-2 text-xs font-semibold">Demo listing</span>
            </div>
            <div className="p-5 sm:p-8">
              <p className="text-sm font-semibold text-[#0F6E6E]">Watamu</p>
              <h2 className="mt-2 text-3xl font-semibold">{selectedProperty.name}</h2>
              <p className="mt-4 text-base leading-7 text-[#5F6B76]">{selectedProperty.description}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-[#5F6B76] sm:grid-cols-3">
                <span className="rounded-[8px] border border-[#E7E1D6] p-3"><BedDouble className="mr-2 inline" size={18} />Bedrooms pending</span>
                <span className="rounded-[8px] border border-[#E7E1D6] p-3"><Bath className="mr-2 inline" size={18} />Bathrooms pending</span>
                <span className="rounded-[8px] border border-[#E7E1D6] p-3">{selectedProperty.subCategory ?? 'Type pending'}</span>
              </div>
              <div className="mt-6 grid gap-3 rounded-[12px] bg-[#FAF7F2] p-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="text-sm text-[#5F6B76]">Price</p>
                  <p className="mt-1 text-2xl font-semibold text-[#1F2933]">Price on request</p>
                </div>
                <button type="button" onClick={() => alert('Viewing request saved. Demo only: no request was sent.')} className="min-h-12 rounded-full bg-[#D9573B] px-6 text-sm font-semibold text-white">Request viewing</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
};

export default WageniPage;
