import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "bootstrap/dist/css/bootstrap.min.css";
import "./User.css";
import { startGameRequest } from "../store/actions/gameActions";

const User = ({ onSubmit, onBack }) => {
  const [name, setName] = useState("");
  const dispatch = useDispatch();
  const { sessionId, loading, error } = useSelector(state => state.game);

  useEffect(() => {
    if (sessionId && onSubmit) {
      onSubmit(name);
    }
  }, [sessionId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      dispatch(startGameRequest(name));
    }
  };

  return (
    <div className="user-container d-flex justify-content-center align-items-center">
      <div className="user-form-card">
        <button onClick={onBack} className="btn back-btn mb-3">
          ← Back
        </button>
        <h2 className="text-center mb-4">Enter Your Name</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-lg btn-primary w-100 submit-btn" disabled={loading}>
            {loading ? 'Starting...' : 'Submit'}
          </button>
          {error && <div className="alert alert-danger mt-3">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default User;
