
import { useState } from "react";

function Projects() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState("");
  const [fileCount,setFileCount]=useState(0);
  const [pythonFiles,setPythonFiles]=useState([]);
  const [totalFindings, setTotalFindings] = useState(0);

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith(".zip")) {
      setSelectedFile(null);
      setPythonFiles([]);
      setFileCount(0);
      setTotalFindings(0);
      setMessage("Please select a ZIP file.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setPythonFiles([]);
    setFileCount(0);
    setTotalFindings(0);
    setMessage("ZIP file selected successfully!");
  }

const handleUpload = async () => {
  if (!selectedFile) {
    setMessage("Please select a ZIP file first!");
    return;
  }

  const formData = new FormData();

  formData.append("file", selectedFile);

  try {
    const response = await fetch(
  "https://codesentinel-ajx9.onrender.com/api/upload/",
      {
        method: "POST",
        body: formData
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error || "Upload failed!");
      return;
    }

    setMessage(data.message);
    setPythonFiles(data.python_files || []);
    setFileCount(data.python_file_count || 0);
    setTotalFindings(data.total_findings || 0);

  } catch (error) {
    console.log(error);
    setMessage("Could not connect to Django!");
  }
};

  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">Projects</h1>

      <p className="text-secondary mb-4">
        Upload your Python projects for security analysis.
      </p>

      <div className="card bg-secondary text-white shadow-sm">
        <div className="card-body p-4">

          <h4 className="mb-3">Upload Project</h4>

          <p className="text-light">
            Select a ZIP file containing your Python project.
          </p>

          <input
            type="file"
            className="form-control bg-dark text-white border-dark"
            accept=".zip"
            onChange={handleFileChange}
          />

          {selectedFile && (
            <div className="mt-3">
              <p>
                Selected file: <strong>{selectedFile.name}</strong>
              </p>
              <p>
                File size: {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          {message && (
            <p className="mt-3 text-info">
              {message}
            </p>
          )}

         <button
  className="btn btn-primary"
  onClick={handleUpload}
  disabled={!selectedFile}
>
  Upload Project
</button>
 {/* Python Files Section */}

      {pythonFiles.length > 0 && (
        <div className="mt-4">
          <div className="card bg-dark text-white border-danger mb-4">
    <div className="card-body">
    <h4 className="text-danger">Security Analysis Summary</h4>

    <h2>{totalFindings}</h2>

    <p className="mb-0">Total security findings detected</p>
  </div>
</div>
          <h3 className="fw-bold">
            Python Files Found
          </h3>

          <p className="fw-bold">
            Total Python files: {fileCount}
          </p>

          {pythonFiles.map((file, index) => (
            <div
              className="card bg-dark text-white shadow-sm mb-3"
              key={index}
            >

              <div className="card-header">
                <strong>{file.filename}</strong>
              </div>

              <div className="card-body">
                {file.findings && file.findings.length > 0 && (
  <div className="mb-3">
    <h5 className="text-danger">Security Findings</h5>

    {file.findings.map((finding, findingIndex) => (
      <div
        className="alert alert-danger"
        key={findingIndex}
      >
        <h6>{finding.rule}</h6>

        <p className="mb-1">
          Severity: {finding.severity}
        </p>

        <p className="mb-1">
          Line: {finding.line}
        </p>

        <p className="mb-0">
          {finding.message}
        </p>
      </div>
    ))}
  </div>
    )}
                <pre
                  className="text-info mb-0"
                  style={{
                    whiteSpace: "pre-wrap",
                    overflowX: "auto"
                  }}
                >
                  {file.source_code}
                </pre>

              </div>

            </div>
          ))}

        </div>
      )}

      {message === "ZIP file uploaded successfully!" &&
        fileCount === 0 && (
          <div className="alert alert-warning mt-4">
            No Python files were found in this ZIP archive.
          </div>
        )}
        </div>
      </div>

    </div>
  );
}

export default Projects;
