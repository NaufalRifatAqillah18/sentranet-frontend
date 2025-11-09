import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); // hapus status login
    navigate("/"); // kembali ke login
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Selamat datang di Dashboard!</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
