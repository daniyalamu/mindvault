import React from "react";
import { useSelector } from "react-redux";
import "bootstrap/dist/css/bootstrap.min.css";
import mindVaultLogo from "../assets/MindVault.png";
import userLogo from "../assets/logo.png";

export default function Navbar() {
  const { playerName } = useSelector(state => state.game);
  
  return (
    <nav
      className="navbar shadow-sm border-bottom border-light"
      style={{ 
        backgroundColor: "#0A436A", 
        borderBottomWidth: "2px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        margin: 0,
        padding: 0,
        zIndex: 1030
      }}
    >
      <div className="px-3 px-md-4 py-2" style={{ width: "100%" }}>
        <div className="d-flex justify-content-between align-items-center w-100">
          <a
            className="navbar-brand d-flex align-items-center m-0"
            href="#"
          >
            <div
              className="d-flex align-items-center justify-content-center bg-white rounded p-1"
              style={{
                width: "120px",
                height: "40px",
                aspectRatio: "3/2",
              }}
            >
              <img
                src={mindVaultLogo}
                alt="MindVault"
                className="img-fluid"
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                  transition: "transform 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </a>

          <div className="d-flex align-items-center gap-3">
            {playerName && (
              <span 
                className="text-white fw-semibold"
                style={{
                  fontSize: "16px",
                  letterSpacing: "0.5px"
                }}
              >
                {playerName}
              </span>
            )}
            <img
              src={userLogo}
              alt="User Profile"
              className="rounded-circle border border-2 border-light"
              style={{
                width: "45px",
                height: "45px",
                objectFit: "cover",
                cursor: "pointer",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow =
                  "0 0 12px rgba(255, 255, 255, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
