
function Dashboard() {
  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">CodeSentinel</h1>

      <p className="text-secondary">
        Automated Code Review & Security Analysis
      </p>

      <div className="row g-3 mb-4">

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>Total Findings</h6>
            <h2>0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>High</h6>
            <h2 className="text-danger">0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>Medium</h6>
            <h2 className="text-warning">0</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>Low</h6>
            <h2 className="text-success">0</h2>
          </div>
        </div>

      </div>

      <h3 className="mb-3">Detected Findings</h3>

      <div className="alert alert-info">
        No scan results available yet. Upload a Python project
        from the Projects page to begin security analysis.
      </div>

    </div>
  );
}

export default Dashboard;
