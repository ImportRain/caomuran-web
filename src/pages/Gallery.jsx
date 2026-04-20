import { useMemo, useState } from 'react';
import {
  galleryCategories,
  galleryItems,
} from '../data/galleryItems.js';
import './Gallery.css';

export default function Gallery() {
  const [active, setActive] = useState('all');
  const [preview, setPreview] = useState(null);

  const filtered = useMemo(() => {
    if (active === 'all') return galleryItems;
    return galleryItems.filter((it) => it.category === active);
  }, [active]);

  return (
    <>
      <section className="page-hero page-hero--gallery">
        <div className="container">
          <span className="eyebrow">作品画廊</span>
          <h1>每一块染布，都有一个故事</h1>
          <p>
            这里展出的每一件作品，都出自我们的种子讲师、学员家庭或社区课堂。
            <br />
            色彩是表象，故事是灵魂。
          </p>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="gallery-filter">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                className={`gallery-filter__btn ${active === c.id ? 'is-active' : ''}`}
                onClick={() => setActive(c.id)}
              >
                {c.label}
                <span className="gallery-filter__count">
                  {c.id === 'all'
                    ? galleryItems.length
                    : galleryItems.filter((it) => it.category === c.id).length}
                </span>
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((it) => (
              <article
                key={it.id}
                className="gallery-item"
                onClick={() => setPreview(it)}
              >
                <div className="gallery-item__img-wrap">
                  <img src={it.image} alt={it.title} loading="lazy" />
                  <div className="gallery-item__overlay">
                    <span>点击查看详情</span>
                  </div>
                </div>
                <div className="gallery-item__meta">
                  <div className="gallery-item__tags">
                    <span>{it.material}</span>
                    <span className="is-soft">{it.technique}</span>
                  </div>
                  <h3>{it.title}</h3>
                  <div className="gallery-item__author">— {it.author}</div>
                </div>
              </article>
            ))}
          </div>

          <div className="gallery-tip">
            💡 有自己的草木染作品想展示？右下角点击智能助手留言，我们会与您联系
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {preview && (
        <div className="lightbox" onClick={() => setPreview(null)}>
          <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox__close"
              onClick={() => setPreview(null)}
              aria-label="关闭"
            >
              ×
            </button>
            <div className="lightbox__img">
              <img src={preview.image} alt={preview.title} />
            </div>
            <div className="lightbox__body">
              <h3>{preview.title}</h3>
              <div className="lightbox__tags">
                <span>🌱 {preview.material}</span>
                <span>🖐 {preview.technique}</span>
              </div>
              <p className="lightbox__story">"{preview.story}"</p>
              <div className="lightbox__author">— {preview.author}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
