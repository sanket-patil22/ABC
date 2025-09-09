import React, { useState, useEffect } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [passwordLength, setPasswordLength] = useState(8);

  // Characters to use in password
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ()";

  // Function to generate a random password
  const generatePassword = () => {
    let pass = "";
    for (let i = 0; i < passwordLength; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pass);
  };

  // Run only once when page loads
  useEffect(() => {
    generatePassword();
  }, []);

  // Increase length and regenerate password
  const handleLengthIncrease = () => {
    setPasswordLength(passwordLength + 1);
    generatePassword();
  };

  // Decrease length and regenerate password
  const handleLengthDecrease = () => {
    if (passwordLength === 8) return; // minimum length 8
    setPasswordLength(passwordLength - 1);
    generatePassword();
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center flex-col gap-y-5">
      {/* Password box */}
      <input
        type="text"
        className="h-10 w-96 outline-none border border-slate-800 rounded-lg px-5 text-center"
        value={password}
        readOnly
      />

      <div className="flex items-center justify-center gap-x-2">
        {/* Increase Button */}
        <button
          className="h-10 px-5 text-xl font-bold bg-slate-700 text-slate-200 rounded-lg outline-none"
          onClick={handleLengthIncrease}
        >
          +
        </button>

        {/* Show Password Length */}
        <input
          type="text"
          className="h-10 w-60 text-center outline-none border border-slate-800 rounded-lg"
          value={passwordLength}
          readOnly
        />

        {/* Decrease Button */}
        <button
          className="h-10 px-5 text-xl font-bold bg-slate-700 text-slate-200 rounded-lg outline-none"
          onClick={handleLengthDecrease}
        >
          -
        </button>
      </div>

      {/* Generate Button */}
      <button
        className="h-10 px-5 text-xl font-bold bg-green-600 text-white rounded-lg outline-none"
        onClick={generatePassword}
      >
        Generate Password
      </button>
    </div>
  );
}

export default App;
