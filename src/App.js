import React, { useEffect } from "react";
import { Log } from "./logger";

function App() {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYWxhbXZhcnNoaXRoYUBnbWFpbC5jb20iLCJleHAiOjE3NTY5NzAyNDEsImlhdCI6MTc1Njk2OTM0MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjU1OWY3ZTU4LTU5YWQtNGE4YS05N2I5LTVhMmE4ODJmYzViYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InZhcnNoaXRoYSBsYWxhbSIsInN1YiI6IjE5NTJlYzkwLTI5NTctNGE1OC04YzMxLTU3MzgzY2UzMGMyNiJ9LCJlbWFpbCI6ImxhbGFtdmFyc2hpdGhhQGdtYWlsLmNvbSIsIm5hbWUiOiJ2YXJzaGl0aGEgbGFsYW0iLCJyb2xsTm8iOiIyMmwzMWE0NjMyIiwiYWNjZXNzQ29kZSI6Ill6dUplVSIsImNsaWVudElEIjoiMTk1MmVjOTAtMjk1Ny00YTU4LThjMzEtNTczODNjZTMwYzI2IiwiY2xpZW50U2VjcmV0IjoibVNNTnFLcE16cVZLQmdjeiJ9.40uqQViHyLzeLWU1f5OfBJ27K5IMeJgwIF7xIctW9rI";

  useEffect(() => {
    Log("info", "React app started", token);
    Log("info", "User opened homepage", token);
  }, []);

  return (
    <div className="App">
      <h1>URL Shortener (Frontend Exam)</h1>
      <p>✅ Logging is integrated. Check console for log results.</p>
    </div>
  );
}

export default App;