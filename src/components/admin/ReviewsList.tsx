import React from 'react';
import { primaryButton, quietButton } from '@/components/admin/controls';
import AddReview from '@/components/admin/AddReview';
import DatabaseGate, { type Call, RowsStatus, useRows } from '@/components/admin/DatabaseGate';
import { Avatar } from '@/components/site/AccountMenu';
import { Stars } from '@/components/site/Reviews';
import type { Review } from '@/services/reviews';

const List = ({ call }: { call: Call }) => {
  const { rows, problem, load, update, remove } = useRows<Review>(call, 'reviews');
  const sorted = [...(rows ?? [])].sort((a, b) => Number(b.status === 'pending') - Number(a.status === 'pending'));
  return (
    <>
      <AddReview call={call} onAdded={load} />
      <RowsStatus problem={problem} loading={!rows} onRetry={load} />
      {rows && (
        <ul className="divide-y divide-navy/15 border-y border-navy/15">
          {sorted.map((review) => (
            <li key={review.id} className="flex flex-wrap items-start justify-between gap-4 py-5">
              <div className="min-w-0 flex-1 basis-72">
                <p className="flex flex-wrap items-center gap-3 font-bold"><Stars rating={review.rating} />{review.place}{review.status === 'pending' && <span className="rounded-full bg-gold px-3 py-0.5 text-sm text-ink">Waiting for you</span>}</p>
                <p className="mt-2 whitespace-pre-line break-words text-lg leading-snug">{review.body}</p>
                <p className="mt-2 flex items-center gap-3 text-[#4F6670]"><Avatar visitor={{ name: review.name, email: '', photo: review.photo }} />{review.name}, {new Date(review.created_at).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</p>
              </div>
              <div className="flex gap-2">
                {review.status === 'pending'
                  ? <button type="button" className={primaryButton} onClick={() => update(review.id, { status: 'approved' })}>Approve</button>
                  : <button type="button" className={quietButton} onClick={() => update(review.id, { status: 'pending' })}>Hide</button>}
                <button type="button" className={quietButton} onClick={() => { if (window.confirm(`Delete the review by ${review.name} for good?`)) remove(review.id); }}>Delete</button>
              </div>
            </li>
          ))}
          {rows.length === 0 && <li className="py-6">No reviews yet. New ones appear here first, for you to approve.</li>}
        </ul>
      )}
    </>
  );
};

const ReviewsList = () => (
  <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
    <h1 className="font-display text-4xl">Reviews</h1>
    <DatabaseGate offline={<p className="max-w-2xl rounded-lg bg-sand p-4 text-lg">Visitors can write reviews now, but each one stays on their own device. Set up the online database in the Database tab, and new reviews will arrive here for you to approve.</p>}>
      {(call) => <List call={call} />}
    </DatabaseGate>
  </div>
);

export default ReviewsList;
