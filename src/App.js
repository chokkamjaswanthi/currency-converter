import { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";
import History from "./History";
import "./App.css";

const currencies = [
  { code: "USD", country: "United States" },
  { code: "INR", country: "India" },
  { code: "EUR", country: "European Union" },
  { code: "GBP", country: "United Kingdom" },
  { code: "JPY", country: "Japan" },
  { code: "AUD", country: "Australia" },
  { code: "CAD", country: "Canada" },
  { code: "CHF", country: "Switzerland" },
  { code: "CNY", country: "China" },
  { code: "SGD", country: "Singapore" }
];

function App() {
  /* ---------- AUTH ---------- */
  const [page, setPage] = useState("login");
  const [user, setUser] = useState("");

  /* ---------- CONVERTER ---------- */
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  /* ---------- SEARCH FROM ---------- */
  const [fromSearch, setFromSearch] = useState("");
  const [showFrom, setShowFrom] = useState(false);

  /* ---------- SEARCH TO ---------- */
  const [toSearch, setToSearch] = useState("");
  const [showTo, setShowTo] = useState(false);

  /* ---------- AUTO LOGIN ---------- */
  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedInUser");
    if (loggedUser) {
      setUser(loggedUser);
      setPage("app");
      const saved =
        JSON.parse(localStorage.getItem(loggedUser + "_history")) || [];
      setHistory(saved);
    }
  }, []);

  /* ---------- FILTER ---------- */
  const filter = (text) =>
    currencies.filter(
      (c) =>
        c.country.toLowerCase().includes(text.toLowerCase()) ||
        c.code.toLowerCase().includes(text.toLowerCase())
    );

  /* ---------- CONVERT ---------- */
  const convert = async () => {
    const res = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${from}`
    );
    const data = await res.json();
    const value = (amount * data.rates[to]).toFixed(2);

    setResult(`${amount} ${from} = ${value} ${to}`);

    const newHistory = [
      `${amount} ${from} = ${value} ${to}`,
      ...history
    ];
    setHistory(newHistory);
    localStorage.setItem(user + "_history", JSON.stringify(newHistory));
  };

  /* ---------- LOGOUT ---------- */
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser("");
    setPage("login");
  };

  /* ---------- ROUTING ---------- */
  if (page === "login")
    return (
      <Login
        onLogin={(u) => {
          setUser(u);
          setPage("app");
        }}
        goRegister={() => setPage("register")}
      />
    );

  if (page === "register")
    return <Register goLogin={() => setPage("login")} />;

  /* ---------- MAIN APP ---------- */
  return (
    <div className="container">
      <div className="card">
        <h2>💱 Currency Converter</h2>
        <p>Welcome, {user}</p>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* FROM SEARCH */}
        <div className="search-box">
          <input
            placeholder="From (Country / Code)"
            value={fromSearch}
            onFocus={() => setShowFrom(true)}
            onChange={(e) => {
              setFromSearch(e.target.value);
              setShowFrom(true);
            }}
          />
          {showFrom && fromSearch && (
            <div className="dropdown">
              {filter(fromSearch).map((c) => (
                <div
                  key={c.code}
                  className="dropdown-item"
                  onClick={() => {
                    setFrom(c.code);
                    setFromSearch(`${c.country} - ${c.code}`);
                    setShowFrom(false);
                  }}
                >
                  {c.country} – {c.code}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TO SEARCH */}
        <div className="search-box">
          <input
            placeholder="To (Country / Code)"
            value={toSearch}
            onFocus={() => setShowTo(true)}
            onChange={(e) => {
              setToSearch(e.target.value);
              setShowTo(true);
            }}
          />
          {showTo && toSearch && (
            <div className="dropdown">
              {filter(toSearch).map((c) => (
                <div
                  key={c.code}
                  className="dropdown-item"
                  onClick={() => {
                    setTo(c.code);
                    setToSearch(`${c.country} - ${c.code}`);
                    setShowTo(false);
                  }}
                >
                  {c.country} – {c.code}
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="convert" onClick={convert}>
          Convert
        </button>

        {result && <h3>{result}</h3>}

        <button onClick={() => setShowHistory(prev => !prev)}>
          {showHistory ? "Hide History" : "Show History"}
        </button>
        {showHistory && <History history={history} />}

        <button className="logout" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
