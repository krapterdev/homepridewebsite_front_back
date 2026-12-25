import '@/components/common/RouteLoader.css';

export default function SiteLoading() {
  return (
    <div className="hp-page-loader" role="status" aria-live="polite">
      <div className="hp-page-loader-ring" aria-hidden="true" />
      <p className="hp-page-loader-text">Loading Home Pride...</p>
    </div>
  );
}
