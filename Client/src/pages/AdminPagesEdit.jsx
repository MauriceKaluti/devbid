// src/pages/admin/AdminPagesEdit.jsx

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { adminAPI } from '../api';
import { toast } from 'react-toastify';

const blockTypes = [
  { type: 'hero', icon: '🎯', label: 'Hero Section' },
  { type: 'text', icon: '📝', label: 'Text Block' },
  { type: 'image', icon: '🖼️', label: 'Image' },
  { type: 'gallery', icon: '📸', label: 'Gallery' },
  { type: 'columns', icon: '📊', label: 'Columns' },
];

function SortableBlock({ block, index, onUpdate, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="card mb-3 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center bg-light">
        <div className="d-flex align-items-center gap-3">
          <div {...attributes} {...listeners} className="cursor-grab">
            <i className="fas fa-grip-vertical text-muted"></i>
          </div>
          <span className="fw-semibold text-capitalize">{block.type} Block</span>
        </div>
        <button
          onClick={() => onRemove(index)}
          className="btn btn-sm btn-outline-danger"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
      <div className="card-body">
        <BlockEditor block={block} onChange={(updated) => onUpdate(index, updated)} />
      </div>
    </div>
  );
}

function BlockEditor({ block, onChange }) {
  switch (block.type) {
    case 'hero':
      return (
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Title"
            value={block.data.title || ''}
            onChange={(e) => onChange({ ...block, data: { ...block.data, title: e.target.value } })}
            className="form-control"
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={block.data.subtitle || ''}
            onChange={(e) => onChange({ ...block, data: { ...block.data, subtitle: e.target.value } })}
            className="form-control"
          />
          <div className="row g-2">
            <div className="col">
              <input
                type="text"
                placeholder="Button Text"
                value={block.data.buttonText || ''}
                onChange={(e) => onChange({ ...block, data: { ...block.data, buttonText: e.target.value } })}
                className="form-control"
              />
            </div>
            <div className="col">
              <input
                type="text"
                placeholder="Button URL"
                value={block.data.buttonUrl || ''}
                onChange={(e) => onChange({ ...block, data: { ...block.data, buttonUrl: e.target.value } })}
                className="form-control"
              />
            </div>
          </div>
        </div>
      );

    case 'text':
      return (
        <textarea
          rows="6"
          placeholder="Enter HTML content..."
          value={block.data.content || ''}
          onChange={(e) => onChange({ ...block, data: { ...block.data, content: e.target.value } })}
          className="form-control font-monospace small"
        />
      );

    case 'image':
      return (
        <div className="text-center py-4">
          {block.data.url ? (
            <img src={block.data.url} alt={block.data.alt} className="img-fluid rounded shadow" style={{ maxHeight: '300px' }} />
          ) : (
            <div className="bg-light border rounded d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
              <span className="text-muted">No image selected</span>
            </div>
          )}
          <input
            type="text"
            placeholder="Image URL"
            value={block.data.url || ''}
            onChange={(e) => onChange({ ...block, data: { ...block.data, url: e.target.value } })}
            className="form-control mt-3"
          />
          <input
            type="text"
            placeholder="Alt text"
            value={block.data.alt || ''}
            onChange={(e) => onChange({ ...block, data: { ...block.data, alt: e.target.value } })}
            className="form-control mt-2"
          />
        </div>
      );

    default:
      return <p className="text-muted">Editor not implemented yet</p>;
  }
}

export default function AdminPagesEdit({ isCreate = false }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState({
    title: '',
    slug: '',
    meta_title: '',
    meta_description: '',
    blocks: [],
    published: false,
  });

  const [loading, setLoading] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    if (!isCreate && id) {
      setLoading(true);
      adminAPI.getPage(id)
        .then(res => {
          const data = res.data;
          setPage({
            title: data.title || '',
            slug: data.slug || '',
            meta_title: data.meta_title || '',
            meta_description: data.meta_description || '',
            blocks: (data.layout_blocks || []).map((b, i) => ({ ...b, id: b.id || `block-${i}` })),
            published: data.published || false,
          });
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, isCreate]);

  const addBlock = (type) => {
    const newBlock = {
      id: `block-${Date.now()}`,
      type,
      data: type === 'hero' ? { title: 'New Hero', subtitle: 'Subtitle' } :
            type === 'text' ? { content: '<p>New text block</p>' } :
            type === 'image' ? { url: '', alt: '' } :
            type === 'gallery' ? { images: [] } :
            type === 'columns' ? { columns: [{}, {}] } : {}
    };

    setPage(prev => ({ ...prev, blocks: [...prev.blocks, newBlock] }));
  };

  const updateBlock = (index, updatedBlock) => {
    setPage(prev => ({
      ...prev,
      blocks: prev.blocks.map((b, i) => i === index ? updatedBlock : b)
    }));
  };

  const removeBlock = (index) => {
    setPage(prev => ({
      ...prev,
      blocks: prev.blocks.filter((_, i) => i !== index)
    }));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setPage(prev => {
        const oldIndex = prev.blocks.findIndex(b => b.id === active.id);
        const newIndex = prev.blocks.findIndex(b => b.id === over.id);
        return {
          ...prev,
          blocks: arrayMove(prev.blocks, oldIndex, newIndex)
        };
      });
    }
  };

  const handleSave = async () => {
    const data = {
      title: page.title,
      slug: page.slug,
      meta_title: page.meta_title || page.title,
      meta_description: page.meta_description,
      layout_blocks: page.blocks.map(({ id, ...block }) => block), // remove temp id
      published: page.published,
    };

    try {
      if (isCreate) {
        await adminAPI.createPage(data);
      } else {
        await adminAPI.updatePage(id, data);
      }
      toast.success('Page saved successfully!');
      navigate('/admin/pages');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save page');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <section>
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">{isCreate ? 'Create Page' : 'Edit Page'}</h3>
            </div>
            <div className="card-body">
              {/* Page Settings */}
              <div className="row mb-5">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Title</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    value={page.title}
                    onChange={e => setPage({ ...page, title: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Slug</label>
                  <input
                    type="text"
                    className="form-control"
                    value={page.slug}
                    onChange={e => setPage({ ...page, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                  />
                </div>
              </div>

              {/* Block Picker */}
              <div className="mb-4">
                <h5 className="fw-bold mb-3">Add Block</h5>
                <div className="d-flex flex-wrap gap-3">
                  {blockTypes.map(bt => (
                    <button
                      key={bt.type}
                      onClick={() => addBlock(bt.type)}
                      className="btn btn-outline-primary d-flex align-items-center gap-2"
                    >
                      <span className="fs-4">{bt.icon}</span>
                      {bt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Blocks List */}
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={page.blocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
                  {page.blocks.length === 0 ? (
                    <div className="text-center py-5 text-muted">
                      <i className="fas fa-plus-circle fa-3x mb-3"></i>
                      <p>No blocks yet. Add one above!</p>
                    </div>
                  ) : (
                    page.blocks.map((block, index) => (
                      <SortableBlock
                        key={block.id}
                        block={block}
                        index={index}
                        onUpdate={updateBlock}
                        onRemove={removeBlock}
                      />
                    ))
                  )}
                </SortableContext>
              </DndContext>

              {/* Save */}
              <div className="mt-5 text-end">
                <button onClick={() => navigate('/admin/pages')} className="btn btn-secondary me-3">
                  Cancel
                </button>
                <button onClick={handleSave} className="btn btn-success btn-lg">
                  Save Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
}