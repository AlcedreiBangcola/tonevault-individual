// Babel injects this module into index.html, so resolve from the page's directory.
import { useCatalog, useProduct } from './src/CatalogViewModel.js';

const money = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 });
const categories = ['', 'Electric', 'Acoustic', 'Semi-hollow'];

function Header({ active }) {
  return <header className="site-header"><div className="header-inner">
    <a className="wordmark" href="?screen=home" aria-label="ToneVault home"><img src="assets/mark.svg" alt="" />tonevault<span className="wordmark-dot">.</span></a>
    <nav aria-label="Main navigation"><a href="?screen=home" aria-current={active === 'home' ? 'page' : undefined}>Home</a><a href="?screen=catalog" aria-current={active !== 'home' ? 'page' : undefined}>The collection <span aria-hidden="true">↗</span></a></nav>
  </div></header>;
}

function Footer() {
  return <footer className="site-footer"><a className="footer-brand" href="?screen=home">tonevault.</a><p>A little closer to your next sound.</p><span>Independent student storefront · Illustrative artwork</span></footer>;
}

function StockBadge({ product }) {
  return <span className={`stock-badge ${product.stock === 0 ? 'sold' : product.stock <= 3 ? 'low' : ''}`}><span aria-hidden="true">●</span> {product.stockLabel}</span>;
}

function ProductCard({ product, number }) {
  return <article className="product-card">
    <a className="product-picture" href={`?screen=detail&id=${product.id}`} aria-label={`View ${product.name}`}>
      <span className="picture-number">{String(number).padStart(2, '0')}</span>
      <img src={product.image_url || 'assets/pacifica.svg'} alt={`Illustration of ${product.name} in ${product.finish}`} loading="lazy" />
      <span className="picture-arrow" aria-hidden="true">↗</span>
    </a>
    <div className="product-meta"><span>{product.category}</span><StockBadge product={product} /></div>
    <h3><a href={`?screen=detail&id=${product.id}`}>{product.name}</a></h3>
    <div className="product-bottom"><span className="finish">{product.finish}</span><strong>{money.format(product.price)}</strong></div>
  </article>;
}

function RequestState({ vm, detail = false, children }) {
  if (vm.state === 'loading') return <div className="state-panel" role="status"><span className="loading-dot" />Loading {detail ? 'this guitar' : 'the collection'}…</div>;
  if (vm.state === 'error') return <div className="state-panel error-panel" role="alert"><span className="state-symbol">!</span><h2>The catalog is taking a break.</h2><p>{vm.message}</p><button className="button primary" onClick={vm.retry}>Retry</button></div>;
  if (vm.state === 'empty') return <div className="state-panel"><span className="state-symbol">↗</span><h2>{detail ? 'Guitar not found.' : 'No guitars found.'}</h2><p>{detail ? 'This listing may have moved, or the link may be incorrect.' : `No matches for “${vm.search || 'all guitars'}”${vm.category ? ` in ${vm.category}` : ''}. Try another name or category.`}</p>{detail ? <a className="button primary" href="?screen=catalog">Back to collection</a> : <button className="button primary" onClick={vm.clearFilters}>Clear search & filters</button>}</div>;
  return children;
}

function Home() {
  const vm = useCatalog({ featured: true });
  return <><Header active="home" /><main>
    <section className="hero content-width">
      <div className="hero-copy"><p className="eyebrow"><span /> A GOOD GUITAR. A NEW CHAPTER.</p><h1>Find your<br />next <em>sound.</em></h1><p className="hero-description">From your first chord to your next favorite riff. Find a guitar that feels like you.</p><a className="button primary" href="?screen=catalog">Explore the collection <span aria-hidden="true">↗</span></a><div className="hero-note"><span className="tiny-line" /> Electric · Acoustic · Hollow & semi-hollow</div></div>
      <div className="hero-art"><span className="art-label">THE EVERYDAY COLLECTION / 01</span><div className="hero-orbit" /><img src="assets/pacifica.svg" alt="Illustration of a sonic-blue electric guitar" /><div className="art-caption"><span>Made for the moments<br />between everything else.</span><span className="art-star" aria-hidden="true">✳</span></div></div>
    </section>
    <section className="featured content-width"><div className="section-heading"><div><p className="eyebrow">A FEW GOOD PLACES TO START</p><h2>Meet your next favorite.</h2></div><a className="text-link" href="?screen=catalog">View collection <span aria-hidden="true">↗</span></a></div><RequestState vm={vm}><div className="product-grid featured-grid">{vm.products.map((product, index) => <ProductCard key={product.id} product={product} number={index + 1} />)}</div></RequestState></section>
    <section className="closing-note content-width"><span aria-hidden="true">♪</span><p>Good things happen<br />when you pick up a guitar.</p><a className="text-link" href="?screen=catalog">Find yours ↗</a></section>
  </main><Footer /></>;
}

function Catalog() {
  const vm = useCatalog();
  return <><Header active="catalog" /><main className="content-width catalog-main"><div className="catalog-intro"><p className="eyebrow">THE TONEVAULT COLLECTION</p><h1>A guitar for<br /><em>your kind of music.</em></h1><p>Take a look around. Your next sound is in here somewhere.</p></div>
    <section aria-label="Guitar collection"><div className="catalog-tools"><div className="category-tabs" role="group" aria-label="Filter by guitar category">{categories.map(category => <button key={category} className={vm.category === category ? 'selected' : ''} aria-pressed={vm.category === category} onClick={() => vm.setCategory(category)}>{category || 'All guitars'}</button>)}</div><label className="search-field"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input type="search" aria-label="Search guitars" placeholder="Search a guitar…" value={vm.search} onChange={event => vm.setSearch(event.target.value)} /></label></div>
    <div className="results-line" aria-live="polite"><span>{vm.state === 'ready' ? `${vm.products.length} guitar${vm.products.length === 1 ? '' : 's'} to discover` : vm.state === 'empty' ? '0 guitars found' : 'The collection'}</span><span>Find something that feels right.</span></div>
    <RequestState vm={vm}><div className="product-grid">{vm.products.map((product,index) => <ProductCard key={product.id} product={product} number={index + 1} />)}</div></RequestState></section>
  </main><Footer /></>;
}

function Detail({ id }) {
  const vm = useProduct(id);
  const product = vm.products[0];
  return <><Header active="catalog" /><main className="content-width detail-main"><a className="back-link" href="?screen=catalog">← Back to the collection</a><RequestState vm={vm} detail>{product && <article className="detail-layout"><div className="detail-art"><span className="eyebrow">THE TONEVAULT COLLECTION</span><img src={product.image_url || 'assets/pacifica.svg'} alt={`Illustration of ${product.name} in ${product.finish}`} /><span className="illustration-note">Illustration for reference</span></div><div className="detail-copy"><p className="eyebrow">{product.category} / {product.sku}</p><h1>{product.name}</h1><p className="detail-finish">{product.finish}</p><StockBadge product={product} /><p className="detail-price">{money.format(product.price)}</p><p className="detail-description">{product.description}</p><dl className="spec-list"><div><dt>Category</dt><dd>{product.category}</dd></div><div><dt>Finish</dt><dd>{product.finish}</dd></div><div><dt>Available stock</dt><dd>{product.stock} unit{product.stock === 1 ? '' : 's'}</dd></div></dl>{product.stock === 0 ? <button className="button sold-button" disabled>Currently sold out</button> : <a className="button primary detail-cta" href="?screen=catalog">Explore more guitars <span aria-hidden="true">↗</span></a>}<p className="detail-footnote">A catalog to explore. Online ordering is not available.</p></div></article>}</RequestState></main><Footer /></>;
}

// Browser navigation is confined to the entry point; ViewModels never touch the DOM.
const parameters = new URLSearchParams(window.location.search);
const screen = parameters.get('screen') || 'home';
ReactDOM.createRoot(document.getElementById('root')).render(
  screen === 'detail' ? <Detail id={parameters.get('id') || ''} /> : screen === 'catalog' ? <Catalog /> : <Home />
);
