import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import Strike from '@tiptap/extension-strike';
import TextAlign from '@tiptap/extension-text-align';
import Blockquote from '@tiptap/extension-blockquote';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import Highlight from '@tiptap/extension-highlight';

// Modern lowlight (v3+) – use createLowlight
import { createLowlight } from 'lowlight';
import { common } from 'lowlight'; // includes most popular languages (smaller bundle)

const lowlight = createLowlight(common);
// If you want ALL languages (larger bundle), use: createLowlight()

const RichTextEditor = ({ value = '', onChange, placeholder = 'Start writing your content...' }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        link: false,            // we add custom Link below
        codeBlock: false,       // disable built-in to use CodeBlockLowlight
        horizontalRule: false,
        blockquote: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary',
          style: 'text-decoration: underline;',
        },
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
        HTMLAttributes: {
          class: 'img-fluid rounded shadow-sm my-4 mx-auto d-block',
          style: 'max-width: 100%; height: auto;',
        },
      }),
      Placeholder.configure({ placeholder }),
      Underline,
      Strike,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({
        types: ['heading', 'paragraph', 'image', 'blockquote'],
      }),
      Blockquote,
      HorizontalRule,
      CodeBlockLowlight.configure({
        lowlight,
        defaultLanguage: 'plaintext',
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'form-control shadow-none p-4 prose prose-lg max-w-none focus:outline-none',
        style: 'min-height: 350px; border-radius: 0.375rem; border: 1px solid #ced4da;',
      },
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="border rounded-lg shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="bg-light border-bottom p-3 d-flex flex-wrap gap-2 align-items-center">
        {/* Basic Marks */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`btn btn-sm ${editor.isActive('bold') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-bold"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`btn btn-sm ${editor.isActive('italic') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-italic"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`btn btn-sm ${editor.isActive('underline') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-underline"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`btn btn-sm ${editor.isActive('strike') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-strikethrough"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCode().run()}
            className={`btn btn-sm ${editor.isActive('code') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-code"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            className={`btn btn-sm ${editor.isActive('highlight') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-highlighter"></i>
          </button>
        </div>

        {/* Headings */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`btn btn-sm ${editor.isActive('heading', { level: 1 }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            H1
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`btn btn-sm ${editor.isActive('heading', { level: 2 }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            H2
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`btn btn-sm ${editor.isActive('heading', { level: 3 }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            H3
          </button>
        </div>

        {/* Lists */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`btn btn-sm ${editor.isActive('bulletList') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-list-ul"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`btn btn-sm ${editor.isActive('orderedList') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-list-ol"></i>
          </button>
        </div>

        {/* Block Elements */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`btn btn-sm ${editor.isActive('blockquote') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-quote-left"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`btn btn-sm ${editor.isActive('codeBlock') ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-terminal"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className="btn btn-sm btn-outline-secondary"
          >
            <i className="fas fa-minus"></i> HR
          </button>
        </div>

        {/* Text Alignment */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().setTextAlign('left').run()}
            className={`btn btn-sm ${editor.isActive({ textAlign: 'left' }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-align-left"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setTextAlign('center').run()}
            className={`btn btn-sm ${editor.isActive({ textAlign: 'center' }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-align-center"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setTextAlign('right').run()}
            className={`btn btn-sm ${editor.isActive({ textAlign: 'right' }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-align-right"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            className={`btn btn-sm ${editor.isActive({ textAlign: 'justify' }) ? 'btn-primary text-white' : 'btn-outline-secondary'}`}
          >
            <i className="fas fa-align-justify"></i>
          </button>
        </div>

        {/* Media */}
        <div className="btn-group me-3" role="group">
          <button
            type="button"
            onClick={() => {
              const url = window.prompt('Enter link URL');
              if (url) editor.chain().focus().setLink({ href: url }).run();
            }}
            className="btn btn-sm btn-outline-secondary"
          >
            <i className="fas fa-link"></i>
          </button>
          <button
            type="button"
            onClick={() => {
              const url = window.prompt('Enter image URL');
              if (url) editor.chain().focus().setImage({ src: url }).run();
            }}
            className="btn btn-sm btn-outline-secondary"
          >
            <i className="fas fa-image"></i>
          </button>
        </div>

        {/* Utilities */}
        <div className="btn-group ms-auto" role="group">
          <button
            type="button"
            onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
            className="btn btn-sm btn-outline-secondary"
            title="Clear formatting"
          >
            <i className="fas fa-eraser"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            className="btn btn-sm btn-outline-secondary"
            disabled={!editor.can().undo()}
          >
            <i className="fas fa-undo"></i>
          </button>
          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            className="btn btn-sm btn-outline-secondary"
            disabled={!editor.can().redo()}
          >
            <i className="fas fa-redo"></i>
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;