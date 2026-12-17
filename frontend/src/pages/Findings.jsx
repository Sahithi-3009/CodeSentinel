
function Findings() {
  const findings = [
    {
      id: 1,
      title: "Hardcoded Password",
      severity: "High",
      category: "Security",
      file: "settings.py",
      line: 15,
      recommendation: "Use environment variables for passwords."
    },
    {
      id: 2,
      title: "Use of eval()",
      severity: "Medium",
      category: "Security",
      file: "utils.py",
      line: 28,
      recommendation: "Avoid eval() and use safer alternatives."
    },
    {
      id: 3,
      title: "Possible Division by Zero",
      severity: "High",
      category: "Bug",
      file: "calculator.py",
      line: 42,
      recommendation: "Check the denominator before division."
    },
    {
      id: 4,
      title: "Weak Random Generator",
      severity: "Low",
      category: "Security",
      file: "auth.py",
      line: 10,
      recommendation: "Use the secrets module for security-sensitive randomness."
    }
  ];

  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">Findings</h1>

      <p className="text-secondary mb-4">
        Review security issues and potential bugs detected in your projects.
      </p>

      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle">

          <thead>
            <tr>
              <th>Finding</th>
              <th>Severity</th>
              <th>Category</th>
              <th>File</th>
              <th>Line</th>
              <th>Recommendation</th>
            </tr>
          </thead>

          <tbody>
            {findings.map(finding => (
              <tr key={finding.id}>
                <td>{finding.title}</td>

                <td>
                  <span className={`badge ${
                    finding.severity === "High"
                      ? "bg-danger"
                      : finding.severity === "Medium"
                      ? "bg-warning text-dark"
                      : "bg-success"
                  }`}>
                    {finding.severity}
                  </span>
                </td>

                <td>{finding.category}</td>
                <td>{finding.file}</td>
                <td>{finding.line}</td>
                <td>{finding.recommendation}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Findings;
