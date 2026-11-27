import type { Metadata } from 'next';
import { asset } from '../data';
import { POLICY } from './policy';

export const metadata: Metadata = {
  title: 'Privacy policy · Vaultly',
  description: 'What Vaultly stores, what it sends, how Google Drive backup works and how to delete your data.',
};

export default function Privacy() {
  return (
    <main className="legal wrap">
      <a className="legal-back" href={asset('')}>
        <img src={asset('icon.webp')} alt="" width={28} height={28} />
        Vaultly
      </a>
      <h1>Privacy policy</h1>
      <div dangerouslySetInnerHTML={{ __html: POLICY }} />
    </main>
  );
}
