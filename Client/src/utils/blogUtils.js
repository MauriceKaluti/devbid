export const generateMetaDescription = (excerpt, content) => {
  if (excerpt?.trim()) return excerpt.trim();
  const text = content.replace(/<[^>]*>/g, '');
  return text.substring(0, 155) + (text.length > 155 ? '...' : '');
};