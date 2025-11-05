import React from "react";

export default function Notes() {
  const notes = [
    { id: 1, title: "Meeting Notes", date: "2025-11-01", category: "Work" },
    { id: 2, title: "Project Ideas", date: "2025-10-28", category: "Personal" },
    { id: 3, title: "Book Summary", date: "2025-10-25", category: "Reading" },
    { id: 4, title: "Travel Plans", date: "2025-10-20", category: "Personal" },
  ];

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 style={{ color: "#0A436A" }}>My Notes</h1>
            <button
              className="btn text-white"
              style={{ backgroundColor: "#0A436A" }}
            >
              + New Note
            </button>
          </div>
          <div className="row g-3">
            {notes.map((note) => (
              <div key={note.id} className="col-md-6 col-lg-4">
                <div className="card border-0 shadow-sm h-100 hover-card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title" style={{ color: "#0A436A" }}>
                        {note.title}
                      </h5>
                      <span className="badge bg-secondary">{note.category}</span>
                    </div>
                    <p className="card-text text-muted small">{note.date}</p>
                    <p className="card-text">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </p>
                  </div>
                  <div className="card-footer bg-transparent border-0">
                    <button
                      className="btn btn-sm text-white"
                      style={{ backgroundColor: "#0A436A" }}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
