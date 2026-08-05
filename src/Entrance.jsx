import { useState } from "react";
import { useAuth } from "./AuthContext";

/** Users can enter their name to receive a token from the API. */
export default function Entrance() {
  const { signup } = useAuth();
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.target);
    const username = formData.get("name").trim();

    if (!username) {
      setError("Please enter your name.");
      return;
    }

    try {
      await signup(username);
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <>
      <h1>Cave Entrance</h1>
      <p>Your journey has brought you to the base of a rocky mountain.</p>
      <p>
        The quickest path forward is through the mountain&apos;s winding
        tunnels, but a sturdy metal gate sits closed before you.
      </p>
      <p>
        Two giant badgers stand guard on either side of the gate, their eyes
        fixed on you. The one on the left opens its mouth, and with a deep,
        rumbling voice, it asks, &quot;Who approaches? Speak your name.&quot;
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" />
        </label>

        <button>Respond</button>
      </form>

      {error && <p role="alert">{error}</p>}
    </>
  );
}
