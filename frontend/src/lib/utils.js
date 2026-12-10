import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

/**
 * Ensures legacy HTTP Cloudinary URLs are requested over HTTPS on HTTPS sites
 * without altering unrelated external URLs.
 */
export function ensureHttpsCloudinaryUrl(url) {
    if (typeof url !== 'string') return url;
    if (/^http:\/\/res\.cloudinary\.com\//i.test(url)) {
        return url.replace(/^http:\/\//i, 'https://');
    }
    return url;
}
