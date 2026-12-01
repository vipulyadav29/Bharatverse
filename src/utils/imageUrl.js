/**
 * Returns full URL for user profile image.
 * Handles external URLs, local backend upload paths (/uploads/...), and fallback placeholders.
 */
export const getProfileImageUrl = (img) => {
  if (!img) return '/assets/user-avatar.png';
  if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('data:') || img.startsWith('blob:')) {
    return img;
  }
  const base = (typeof window !== 'undefined' && window.__BHARATVERSE_API_URL__)
    ? window.__BHARATVERSE_API_URL__.replace(/\/api\/?$/, '')
    : 'http://localhost:5000';
  return `${base}${img.startsWith('/') ? '' : '/'}${img}`;
};

export default getProfileImageUrl;
