import { useState } from "react";
import { fetchJson } from "../lib/api";

const signupState = {
  name: "",
  email: "",
  password: ""
};

const signinState = {
  email: "",
  password: ""
};

function AuthPanel({ onAuthSuccess }) {
  const [mode, setMode] = useState("signin");
  const [signupData, setSignupData] = useState(signupState);
  const [signinData, setSigninData] = useState(signinState);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const activeData = mode === "signup" ? signupData : signinData;

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (mode === "signup") {
      setSignupData((current) => ({ ...current, [name]: value }));
      return;
    }

    setSigninData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const path = mode === "signup" ? "/api/auth/signup" : "/api/auth/signin";
      const data = await fetchJson(path, {
        method: "POST",
        body: JSON.stringify(activeData)
      });

      localStorage.setItem("projectbazaar-auth", JSON.stringify(data));
      onAuthSuccess(data.user);
      setStatus(mode === "signup" ? "Account created successfully." : "Signed in successfully.");
      setSignupData(signupState);
      setSigninData(signinState);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-shell" id="auth">
      <div className="auth-copy">
        <p className="eyebrow">CLIENT ACCESS</p>
        <h2>Create a polished first impression before the first call.</h2>
        <p>
          Add signup and signin so repeat clients, collaborators, or future dashboard users can
          access your platform professionally.
        </p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <button
            className={mode === "signin" ? "active" : ""}
            type="button"
            onClick={() => setMode("signin")}
          >
            Sign In
          </button>
          <button
            className={mode === "signup" ? "active" : ""}
            type="button"
            onClick={() => setMode("signup")}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" ? (
            <input
              name="name"
              placeholder="Full name"
              value={signupData.name}
              onChange={handleChange}
              required
            />
          ) : null}

          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={activeData.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={activeData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Login"}
          </button>
          {status ? <p className="status-text">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}

export default AuthPanel;
