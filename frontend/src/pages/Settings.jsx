
function Settings() {
  return (
    <div className="container py-4">

      <h1 className="fw-bold mb-2">Settings</h1>

      <p className="text-secondary mb-4">
        Manage your CodeSentinel preferences.
      </p>

      {/* Profile Settings */}
      <div className="card bg-secondary text-white shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">Profile Settings</h4>

          <label className="form-label">Username</label>
          <input
            type="text"
            className="form-control bg-dark text-white border-dark mb-3"
            defaultValue="CodeSentinel User"
          />

          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control bg-dark text-white border-dark"
            placeholder="Enter your email"
          />

        </div>
      </div>

      {/* Security Settings */}
      <div className="card bg-secondary text-white shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-3">Security Settings</h4>

          <div className="form-check mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="notifications"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="notifications">
              Enable scan notifications
            </label>
          </div>

          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="reports"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="reports">
              Enable report notifications
            </label>
          </div>

        </div>
      </div>

      <button className="btn btn-primary" disabled>
        Save Settings (Coming Soon)
      </button>

    </div>
  );
}

export default Settings;
