import type { Metadata } from 'next';
import Footer from '../components/Footer';

export const metadata: Metadata = { title: 'Privacy & terms' };

export default function PrivacyPage() {
  return (
    <main className="page narrow prose">
      <span className="kicker">LEGAL</span>
      <h1>Privacy policy &amp; terms of use</h1>
      <p className="dim">Last updated 26 December 2026</p>
      <h2>What we collect</h2>
      <p>When you create an account we store your email address, the books you save, your reading progress, bookmarks and how many minutes you read each day. If you pay for Plus, support the project or book an advert, we store the amount, the transfer reference and any name or note you give us.</p>
      <h2>How we use it</h2>
      <p>Only to run M King Reads: syncing your library between devices, showing your reading stats, confirming payments and switching on Plus. We do not sell your data. Sponsored cards count anonymous views and clicks; if Google AdSense is enabled, Google may use cookies to show ads, as described in Google&apos;s policies.</p>
      <h2>Payments</h2>
      <p>Payments for Plus, support and adverts are made on our website by bank transfer. The Google Play app has nothing to buy. Plus is not a recurring charge: it simply expires at the end of the period you paid for. If a payment cannot be matched we will contact you by email. Refunds for unconfirmed or mistaken transfers can be requested by email.</p>
      <h2>Books and copyright</h2>
      <p>Books come from Project Gutenberg and other lawful sources. Copyright status differs by country; you are responsible for using works lawfully where you live. See our Copyright &amp; Sources page.</p>
      <h2>Your choices</h2>
      <p>You can delete saved books, notes and bookmarks at any time in the app.</p>
      <h2 id="delete">Delete your account</h2>
      <p>Email <a href="mailto:promisevisuals.apps@gmail.com?subject=Delete%20my%20M%20King%20Reads%20account">promisevisuals.apps@gmail.com</a> from the address you signed in with, with the subject “Delete my M King Reads account”. Within 30 days we delete your account, email address, saved books, reading progress, bookmarks, notes and reading stats, and email you when it is done. We keep records of payments for tax and accounting for up to 6 years. To delete only your reading data and keep the account, use the subject “Delete my M King Reads data”.</p>
      <h2>Contact</h2>
      <p>M King Reads is made by PromiseVisuals Digital Services (Business Name Registration No. 10025400), Nigeria · <a href="mailto:promisevisuals.apps@gmail.com">promisevisuals.apps@gmail.com</a></p>
      <Footer />
    </main>
  );
}
