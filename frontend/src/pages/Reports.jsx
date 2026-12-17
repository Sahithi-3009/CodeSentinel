
function Reports() {
  const reports = [
    {
      id: 1,
      project: "Student Management System",
      date: "07 Dec 2026",
      findings: 5,
      status: "Available"
    },
    {
      id: 2,
      project: "E-Commerce Application",
      date: "06 Dec 2026",
      findings: 8,
      status: "Available"
    },
    {
      id: 3,
      project: "Library Management",
      date: "05 Dec 2026",
      findings: 2,
      status: "Available"
    }
  ];

  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">Reports</h1>

      <p className="text-secondary mb-4">
        View and download your code security analysis reports.
      </p>

      <div className="row g-3">

        {reports.map(report => (
          <div className="col-md-4" key={report.id}>

            <div className="card bg-secondary text-white shadow-sm h-100">

              <div className="card-body">

                <h5 className="card-title">
                  {report.project}
                </h5>

                <p className="text-light">
                  Scan Date: {report.date}
                </p>

                <p>
                  Total Findings: {report.findings}
                </p>

                <span className="badge bg-success mb-3">
                  {report.status}
                </span>

                <button className="btn btn-outline-light w-100" disabled>
                  PDF Download (Coming Soon)
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Reports;
