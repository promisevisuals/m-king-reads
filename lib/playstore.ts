/**
 * M King Reads also ships as an Android app on Google Play (a wrapper around this website).
 * Google Play does not allow an app to point people to paying outside Google Play for digital
 * content, so when the site is opened from the Play Store app we hide Plus prices and buying,
 * paid books, support payments and advert booking. Plus that a reader already has still works,
 * and the website is unchanged.
 *
 * The check runs before the page draws (a small script in app/layout.tsx sets data-play on <html>),
 * so CSS can hide links to /premium, /support and /advertise everywhere (see globals.css).
 */
export const PLAY_PACKAGE = 'com.promisevisuals.mkingreads';
export const PLAY_KEY = 'mkr-play-app';

/** Inline script for <head>: remember the Play app for this visit (sessionStorage) and mark <html>. */
export const PLAY_DETECT_SCRIPT = `try{var q=new URLSearchParams(location.search);if(document.referrer.indexOf('android-app://${PLAY_PACKAGE}')===0||q.get('app')==='play'){sessionStorage.setItem('${PLAY_KEY}','1')}if(sessionStorage.getItem('${PLAY_KEY}')==='1'){document.documentElement.setAttribute('data-play','1')}}catch(e){}`;

export function isPlayApp(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.getAttribute('data-play') === '1';
}
