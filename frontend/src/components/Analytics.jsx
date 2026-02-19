const Analytics = ({ links }) => {
  const total = links.reduce((s, l) => s + (l.clicks || 0), 0);
  const top = [...links]
    .sort((a, b) => (b.clicks || 0) - (a.clicks || 0))[0];

  return (
    <div className="link-form">
      <h3>Analytics</h3>
      <p>Total clicks: {total}</p>
      {top && (
        <p>Top link: {top.siteName} ({top.clicks})</p>
      )}
    </div>
  );
};

export default Analytics;