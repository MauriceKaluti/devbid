import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { publicAPI } from '../api';
import LayoutRenderer from '../components/LayoutRenderer';
import NotFound from './NotFound';

export default function DynamicPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicAPI.getPageBySlug(slug)
      .then(res => {
        const data = res.data;

        // CRITICAL: Parse layout_blocks from string to object
        let parsedBlocks = [];
        if (data.layout_blocks) {
          try {
            parsedBlocks = JSON.parse(data.layout_blocks);
          } catch (e) {
            console.error('Failed to parse layout_blocks JSON:', e);
            parsedBlocks = [];
          }
        }

        setPage({
          ...data,
          layout_blocks: parsedBlocks // ← Now it's an array/object
        });

        document.title = data.title + ' | Your Site';
      })
      .catch(() => setPage(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!page) return <NotFound />;

  return (
    <section>
      <div className="container py-5">
        <h1 className="display-4 mb-4">{page.title}</h1>
        <LayoutRenderer blocks={page.layout_blocks} />
      </div>
    </section>
  );
}