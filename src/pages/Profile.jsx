import React from "react";

export default function Profile() {
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="mb-4" style={{ color: "#0A436A" }}>
            Profile
          </h1>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-secondary d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "120px", height: "120px" }}
                >
                  <span className="text-white fs-1">👤</span>
                </div>
                <h3 style={{ color: "#0A436A" }}>John Doe</h3>
                <p className="text-muted">john.doe@example.com</p>
              </div>
              <hr />
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold" style={{ color: "#0A436A" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="John Doe"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold" style={{ color: "#0A436A" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    defaultValue="john.doe@example.com"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label fw-bold" style={{ color: "#0A436A" }}>
                    Bio
                  </label>
                  <textarea
                    className="form-control"
                    rows="3"
                    defaultValue="Passionate about organizing knowledge and ideas."
                  />
                </div>
                <div className="col-12 mt-4">
                  <button
                    className="btn text-white px-4"
                    style={{ backgroundColor: "#0A436A" }}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
