/**
 * Upgrades legacy HTTP Cloudinary URLs to HTTPS to prevent mixed-content warnings
 * without altering unrelated external URLs.
 */
export const normalizeCloudinaryUrl = (url) => {
    if (typeof url !== 'string') return url;
    if (/^http:\/\/res\.cloudinary\.com\//i.test(url)) {
        return url.replace(/^http:\/\//i, 'https://');
    }
    return url;
};

