import { useState } from "react";
import Navbar from "./common/Navbar";
import Home from "./pages/Home";
import User from "./pages/User";
import QuestionPage from "./pages/QuestionPage";
import Results from "./pages/Results";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [userName, setUserName] = useState("");

  const handleStartQuiz = () => {
    setCurrentPage("user");
  };

  const handleUserSubmit = (name) => {
    setUserName(name);
    setCurrentPage("question");
    console.log("User name:", name);
  };

  const handleBack = () => {
    setCurrentPage("home");
  };

  const handleQuizEnd = () => {
    setCurrentPage("results");
  };

  return (
    <>
      <Navbar />
      {currentPage === "home" && <Home onStartQuiz={handleStartQuiz} />}
      {currentPage === "user" && <User onSubmit={handleUserSubmit} onBack={handleBack} />}
      {currentPage === "question" && <QuestionPage userName={userName} onQuizEnd={handleQuizEnd} />}
      {currentPage === "results" && <Results />}
    </>
  );
}

export default App;
