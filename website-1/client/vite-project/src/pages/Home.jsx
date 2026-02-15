import { useState } from "react";
import { submitInquiry } from "../services/api";

function Home() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Submitting...");

    try {
      const response = await submitInquiry({ name, message });
      setStatus(response.message);
      setName("");
      setMessage("");
    } catch (error) {
      setStatus("Something went wrong");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "auto" }}>
      <h2>Service Inquiry</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <textarea
            placeholder="Your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button style={{ marginTop: "10px" }} type="submit">
          Submit
        </button>
      </form>

      {status && <p>{status}</p>}
    </div>
  );
}

export default Home;
