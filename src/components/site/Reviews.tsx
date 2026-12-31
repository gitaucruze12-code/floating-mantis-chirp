import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isPreview } from '@/cms/content';
import { Avatar } from '@/components/site/AccountMenu';
import PhotoInput from '@/components/site/PhotoInput';
import SectionHeading from '@/components/site/SectionHeading';
import { useVisitor } from '@/hooks/useVisitor';
import { deleteOwnReview, ownReviews, publishedReviews, sendReview } from '@/services/reviews';

const field = 'mt-1 block min-h-12 w-full rounded-xl border border-navy/30 bg-ivory px-4 py-3 text-base text-navy';
const words = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

export const Stars = ({ rating }: { rating: number }) => (
  <span role="img" aria-label={`${rating} out of 5 stars`} className="inline-flex gap-0.5 text-gold">
    {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={19} aria-hidden="true" className={star <= Math.round(rating) ? 'fill-current' : 'opacity-40'} />)}
  </span>
);

const RatingInput = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
  <fieldset>
    <legend className="font-semibold">Your rating</legend>
    <div className="mt-1 flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <label key={star} className="grid h-12 w-11 cursor-pointer place-items-center rounded-lg has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-navy">
          <input type="radio" name="rating" value={star} checked={value === star} onChange={() => onChange(star)} aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`} className="sr-only" />
          <Star size={32} aria-hidden="true" className={`text-gold ${star <= value ? 'fill-current' : ''}`} />
        </label>
      ))}
      <span className="ml-3 font-semibold">{words[value]}</span>
    </div>
  </fieldset>
);

export interface ReviewPlace { subject: string; place: string }

interface ReviewsProps {
  places: ReviewPlace[]; // the first is what the page is about
  everyPlace?: boolean; // shows the newest reviews of all places
  title?: string;
  className?: string;
}

const Reviews = ({ places, everyPlace = false, title = 'Reviews', className = '' }: ReviewsProps) => {
  const subject = everyPlace ? undefined : places[0].subject;
  const { visitor } = useVisitor();
  const { data: published = [], isError } = useQuery({ queryKey: ['reviews', subject ?? 'all'], queryFn: () => publishedReviews(subject), staleTime: 60_000, retry: 1, enabled: !isPreview });
  const [own, setOwn] = useState(() => ownReviews(subject));
  const [writing, setWriting] = useState(false);
  const [rating, setRating] = useState(0);
  const [busy, setBusy] = useState(false);
  const [photo, setPhoto] = useState('');
  const [error, setError] = useState('');
  const [thanks, setThanks] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const [name, body] = ['name', 'body'].map((key) => String(form.get(key) ?? '').trim());
    if (!rating) { setError('Choose a star rating.'); return; }
    if (!name) { setError('Add your name.'); return; }
    if (body.length < 10) { setError('Write a few more words about your visit.'); return; }
    const about = places.find((item) => item.subject === form.get('subject')) ?? places[0];
    setBusy(true);
    setError('');
    try {
      const where = await sendReview({ subject: about.subject, place: about.place, name, rating, body, ...(photo && { photo }) });
      setPhoto('');
      setThanks(where === 'database' ? 'Thank you. Your review will appear once Adventra has approved it.' : 'Your review is saved on this device. Only you can see it until reviews go online.');
      setOwn(ownReviews(subject));
      setWriting(false);
      setRating(0);
    } catch (problem) {
      setError(problem instanceof DOMException ? 'This browser is blocking storage, so the review couldn’t be saved.' : 'That didn’t send. Check your internet connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  const reviews = [...own.map((review) => ({ ...review, mine: true })), ...published.map((review) => ({ ...review, mine: false }))];
  const average = published.length ? published.reduce((sum, review) => sum + review.rating, 0) / published.length : 0;

  return (
    <section className={className}>
      <SectionHeading title={title}>
        {!writing && <button type="button" onClick={() => { setWriting(true); setThanks(''); }} className="min-h-12 rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light">Write a review</button>}
      </SectionHeading>
      {!everyPlace && average > 0 && <p className="-mt-3 mb-6 flex items-center gap-3 text-lg font-semibold"><Stars rating={average} />{average.toFixed(1)} from {published.length} {published.length === 1 ? 'review' : 'reviews'}</p>}
      {thanks && <p role="status" className="mb-6 rounded-xl bg-sand p-4 text-lg font-semibold">{thanks}</p>}

      {writing && (
        <form noValidate onSubmit={submit} className="mb-8 grid gap-5 rounded-2xl bg-sand p-5 sm:grid-cols-2 sm:p-8">
          <div className="sm:col-span-2"><RatingInput value={rating} onChange={(value) => { setRating(value); setError(''); }} /></div>
          {places.length > 1 && <label className="font-semibold">What is it about?<select name="subject" className={field}>{places.map((item) => <option key={item.subject} value={item.subject}>{item.place}</option>)}</select></label>}
          <label className="font-semibold">Your name, as others will see it<input name="name" maxLength={60} defaultValue={visitor?.name} autoComplete="name" className={field} /></label>
          <PhotoInput value={photo} onChange={setPhoto} />
          <label className="font-semibold sm:col-span-2">Your review<textarea name="body" rows={4} maxLength={1500} className={field} /></label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-navy px-7 font-bold text-white disabled:opacity-60">Post review</button>
            <button type="button" onClick={() => { setWriting(false); setError(''); }} className="min-h-12 rounded-full px-4 font-semibold underline underline-offset-4">Cancel</button>
            {error && <p role="alert" className="font-semibold text-[#A33D2C]">{error}</p>}
          </div>
        </form>
      )}

      {reviews.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="flex flex-col rounded-2xl bg-panel p-6">
              <Stars rating={review.rating} />
              <p className="mt-3 whitespace-pre-line break-words text-lg leading-snug">{review.body}</p>
              <div className="mt-auto flex items-center gap-3 pt-5"><Avatar visitor={{ name: review.name, email: '', photo: review.photo }} /><p className="font-bold">{review.name}</p></div>
              <p className="text-[#4F6670]">
                {everyPlace && <><Link to={review.subject} className="underline underline-offset-4">{review.place}</Link>, </>}
                <time dateTime={review.created_at}>{new Date(review.created_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</time>
              </p>
              {review.mine && <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm font-semibold text-[#7A5410]">Only you can see this <button type="button" onClick={() => { deleteOwnReview(review.id); setOwn(ownReviews(subject)); }} className="min-h-11 underline underline-offset-4">Delete</button></p>}
            </li>
          ))}
        </ul>
      ) : !writing && <p className="text-lg text-[#4F6670]">{isError ? 'Reviews can’t be loaded right now. Refresh the page to try again.' : 'No reviews yet. Been here? Be the first to share how it was.'}</p>}
    </section>
  );
};

export default Reviews;
