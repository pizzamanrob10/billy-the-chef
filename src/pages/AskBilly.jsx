
import { useState } from "react";
import { Link } from "react-router-dom";
import "../AskBilly.css";

export default function AskBilly() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "billy",
      text: "👨‍🍳 Hi, Chef! What would you like to cook today?"
    }
  ]);

  function getReply(question) {
    const q = question.toLowerCase();

    if (/\b(hi|hello|hey)\b/.test(q)) {
      return "Hello, Chef! Ready for a cooking adventure? 🍳";
    }

    if (q.includes("breakfast")) {
      return "Try pancakes, waffles, yogurt parfait, or avocado toast! 🥞";
    }

    if (q.includes("lunch")) {
      return "How about grilled cheese, mini sandwiches, or quesadillas? 🥪";
    }

    if (q.includes("dinner")) {
      return "Pizza, spaghetti, tacos, and mac and cheese are great ideas! 🍕";
    }

    if (q.includes("dessert")) {
      return "Try chocolate chip cookies, brownies, or banana bread! 🍪";
    }

    if (q.includes("drink") || q.includes("milkshake")) {
      return "Try a fruit smoothie or a strawberry milkshake! 🥤";
    }

    if (q.includes("snack")) {
      return "How about fruit salad, apple dippers, or hummus and pita? 🍎";
    }

    if (q.includes("pizza")) {
      return "Pizza is delicious! Find our homemade pizza recipe in Recipe Finder. 🍕";
    }

    if (q.includes("pancake")) {
      return "Check out our Fluffy Pancakes recipe! Ask a grown-up to help with the stove. 🥞";
    }

    if (q.includes("safety") || q.includes("tips")) {
      return "Wash your hands, keep your kitchen clean, and ask a grown-up to help with hot or sharp equipment!";
    }

    if (q.includes("thank")) {
      return "You're welcome, Chef! Happy cooking! 👨‍🍳";
    }

    return "I'm still learning! Try asking me about breakfast, lunch, dinner, desserts, snacks, or cooking tips.";
  }

  function sendMessage(event) {
    event.preventDefault();

    if (!message.trim()) return;

    setMessages(previous => [
      ...previous,
      {
        sender: "user",
        text: message
      },
      {
        sender: "billy",
        text: getReply(message)
      }
    ]);

    setMessage("");
  }

  return (
    <div className="billy-chat-page">

      <header className="billy-chat-nav">
        <h2>👨‍🍳 Billy the Chef</h2>

        <Link to="/dashboard">
          ← Dashboard
        </Link>
      </header>

      <div className="billy-chat-card">

        <div className="billy-chat-header">
          <h1>🤖 Ask Billy</h1>
          <p>Your cooking helper!</p>
        </div>

        <div className="billy-chat-messages"
             role="log"
             aria-live="polite">

          {messages.map((item, index) => (
            <div
              key={index}
              className={`billy-message ${item.sender}`}
            >
              {item.text}
            </div>
          ))}

        </div>

        <form
          className="billy-chat-input"
          onSubmit={sendMessage}
        >
          <input
            type="text"
            aria-label="Ask Billy a question"
            placeholder="Ask Billy a question..."
            value={message}
            maxLength={500}
            onChange={event =>
              setMessage(event.target.value)
            }
          />

          <button type="submit">
            Send ➤
          </button>
        </form>

        <Link
          to="/recipes"
          className="billy-recipes-link"
        >
          🍕 Explore Recipes
        </Link>

      </div>
    </div>
  );
}
