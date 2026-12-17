
import { useState } from "react";

const findings = [
  { id: 1, title: "HardCoded Password", severity: "High" },
  { id: 2, title: "Use of eval()", severity: "Medium" },
  { id: 3, title: "Zero division", severity: "High" },
  { id: 4, title: "Malicious", severity: "Low" }
];

function FindingCard(props) {
  return (
    <div className="card bg-secondary text-white shadow-sm mb-3">
      <div className="card-body">
        <h5>{props.title}</h5>

        <span className={`badge ${
          props.severity === "High"
            ? "bg-danger"
            : props.severity === "Medium"
            ? "bg-warning text-dark"
            : "bg-success"
        }`}>
          {props.severity}
        </span>
      </div>
    </div>
  );
}

function Dashboard() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");

  const totalCount = findings.length;
  const highCount = findings.filter(f => f.severity === "High").length;
  const mediumCount = findings.filter(f => f.severity === "Medium").length;
  const lowCount = findings.filter(f => f.severity === "Low").length;

  const searchFindings = findings.filter(f => {
    const matchesSearch = f.title.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severity === "All" || f.severity === severity;

    return matchesSearch && matchesSeverity;
  });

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
            <h2>{totalCount}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>High</h6>
            <h2 className="text-danger">{highCount}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>Medium</h6>
            <h2 className="text-warning">{mediumCount}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-secondary text-white shadow-sm p-3">
            <h6>Low</h6>
            <h2 className="text-success">{lowCount}</h2>
          </div>
        </div>

      </div>

      <h3 className="mb-3">Detected Findings</h3>

      <div className="row g-3 mb-3">

        <div className="col-md-8">
          <input
            type="text"
            className="form-control bg-secondary text-white border-secondary"
            placeholder="Search findings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select bg-secondary text-white border-secondary"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option value="All">All Severities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

      </div>

      {searchFindings.map(finding => (
        <FindingCard
          key={finding.id}
          title={finding.title}
          severity={finding.severity}
        />
      ))}

      {searchFindings.length === 0 && (
        <p className="alert alert-info">No findings found!</p>
      )}

    </div>
  );
}

export default Dashboard;
