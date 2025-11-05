import React from "react";

export default function Settings() {
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="mb-4" style={{ color: "#0A436A" }}>
            Settings
          </h1>
          <div className="card border-0 shadow-sm mb-3">
            <div className="card-body p-4">
              <h5 className="card-title mb-3" style={{ color: "#0A436A" }}>
                Appearance
              </h5>
              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="darkMode"
                />
                <label className="form-check-label" htmlFor="darkMode">
                  Dark Mode
                </label>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="compactView"
                />
                <label className="form-check-label" htmlFor="compactView">
                  Compact View
                </label>
              </div>
            </div>
          </div>
          <div className="card border-0 shadow-sm mb-3">
            <div className="card-body p-4">
              <h5 className="card-title mb-3" style={{ color: "#0A436A" }}>
                Notifications
              </h5>
              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="emailNotif"
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="emailNotif">
                  Email Notifications
                </label>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="pushNotif"
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="pushNotif">
                  Push Notifications
                </label>
              </div>
            </div>
          </div>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h5 className="card-title mb-3" style={{ color: "#0A436A" }}>
                Privacy
              </h5>
              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="profilePublic"
                />
                <label className="form-check-label" htmlFor="profilePublic">
                  Make Profile Public
                </label>
              </div>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="showActivity"
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="showActivity">
                  Show Activity Status
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
