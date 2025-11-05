import React from "react";

export default function Dashboard() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="mb-4" style={{ color: "#0A436A" }}>
            Dashboard
          </h1>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title" style={{ color: "#0A436A" }}>
                    Total Notes
                  </h5>
                  <h2 className="display-4 fw-bold" style={{ color: "#0A436A" }}>
                    42
                  </h2>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title" style={{ color: "#0A436A" }}>
                    Categories
                  </h5>
                  <h2 className="display-4 fw-bold" style={{ color: "#0A436A" }}>
                    8
                  </h2>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title" style={{ color: "#0A436A" }}>
                    Recent Activity
                  </h5>
                  <h2 className="display-4 fw-bold" style={{ color: "#0A436A" }}>
                    15
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
