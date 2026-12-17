
function ScanHistory() {
  const scans = [
    {
      id: 1,
      project: "Student Management System",
      date: "07 Dec 2026",
      files: 12,
      findings: 5,
      status: "Completed"
    },
    {
      id: 2,
      project: "E-Commerce Application",
      date: "06 Dec 2026",
      files: 20,
      findings: 8,
      status: "Completed"
    },
    {
      id: 3,
      project: "Library Management",
      date: "05 Dec 2026",
      files: 8,
      findings: 2,
      status: "Completed"
    }
  ];

  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">Scan History</h1>

      <p className="text-secondary mb-4">
        View your previous code security scans.
      </p>

      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle">

          <thead>
            <tr>
              <th>Project</th>
              <th>Scan Date</th>
              <th>Files Scanned</th>
              <th>Findings</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {scans.map(scan => (
              <tr key={scan.id}>
                <td>{scan.project}</td>
                <td>{scan.date}</td>
                <td>{scan.files}</td>
                <td>{scan.findings}</td>
                <td>
                  <span className="badge bg-success">
                    {scan.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default ScanHistory;
