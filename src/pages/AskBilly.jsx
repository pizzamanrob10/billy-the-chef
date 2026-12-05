
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../AskBilly.css";

const suggestions = [
  "What can I make for breakfast?",
  "Show me pizza recipes",
  "What can I make with bananas?",
  "Suggest a dessert",
  "Show me dinner recipes",
  "Surprise me!",
  "Give me cooking safety tips"
];

function welcomeMessage() {
  return {
    role: "billy",
    text: "Hi, chef! 👋 Welcome to Billy's Kitchen! I'm Billy, your cooking helper. What shall we cook today?",
    recipes: []
  };
}

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function singular(word) {
  if (word.endsWith("ies")) {
    return word.slice(0, -3) + "y";
  }

  if (word.endsWith("oes")) {
    return word.slice(0, -2);
  }

  if (word.length > 3 && word.endsWith("s")) {
    return word.slice(0, -1);
  }

  return word;
}

function reply(text, matches = []) {
  return {
    role: "billy",
    text,
    recipes: matches
  };
}

function getReply(question) {
  const message = normalize(question);
  const words = message.split(" ");

  // Emergency and allergy safety
  if (
    /\b(allergy|allergic|allergies|fire|choking|injury|burned|burnt|poison|poisoning)\b/
      .test(message)
  ) {
    return reply(
      "Your safety comes first! Stop cooking and tell a trusted grown-up. If someone is in immediate danger, get emergency help. I cannot determine whether food is safe for your allergies."
    );
  }

  // Kitchen safety
  if (
    /\b(safety|safe|knife|knives|oven|stove|raw|boiling|frying)\b/
      .test(message)
  ) {
    return reply(
      "🛡️ Billy's Kitchen Safety Tips:\n\n" +
      "1. Wash your hands before cooking.\n" +
      "2. Ask a grown-up for help with sharp tools and hot appliances.\n" +
      "3. Check ingredients for allergies.\n" +
      "4. Keep your kitchen clean.\n" +
      "5. Never leave cooking food unattended."
    );
  }

  // Cooking timer
  if (/\b(timer|countdown)\b/.test(message)) {
    return reply(
      "⏱️ You can use Billy's Cooking Timer! Click the Timer button below the chat. Keep the timer page open while using it."
    );
  }

  // Random recipe
  if (/\b(random|surprise)\b/.test(message)) {
    const randomRecipe =
      recipes[Math.floor(Math.random() * recipes.length)];

    return reply(
      "🎲 Surprise! Here's a recipe for you to explore!",
      randomRecipe ? [randomRecipe] : []
    );
  }

  // Search recipe names
  const namedRecipes = recipes.filter(recipe => {
    const name = normalize(recipe.name);
    const id = normalize(recipe.id);

    return (
      (name && ` ${message} `.includes(` ${name} `)) ||
      (id && ` ${message} `.includes(` ${id} `))
    );
  });

  if (namedRecipes.length > 0) {
    return reply(
      "😋 Great choice! I found these delicious recipes. Click one to view its ingredients and cooking instructions!",
      namedRecipes.slice(0, 6)
    );
  }

  // Meal categories
  const categories = {
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    dessert: "Desserts",
    desserts: "Desserts",
    snack: "Snacks",
    snacks: "Snacks",
    drink: "Drinks",
    drinks: "Drinks"
  };

  const categoryWord = words.find(
    word => Object.hasOwn(categories, word)
  );

  if (categoryWord) {
    const category = categories[categoryWord];

    const matches = recipes.filter(
      recipe => recipe.category === category
    );

    return reply(
      `🍽️ Here are some delicious ${category.toLowerCase()} recipes!`,
      matches.slice(0, 6)
    );
  }

  // Ingredient and recipe search
  const ignoredWords = [
    "what", "can", "make", "with", "have",
    "the", "some", "and", "show", "find",
    "recipe", "recipes", "please", "you",
    "how", "cook", "food", "for",
    "suggest", "using", "want", "give",
    "today", "something", "that", "contains",
    "only", "without", "need"
  ];

  // Do not make dietary exclusion guarantees.
  if (
    /\b(without|free|avoid|vegan|vegetarian)\b/
      .test(message)
  ) {
    return reply(
      "Please check the full ingredient list with a grown-up. I can suggest recipes, but I cannot guarantee that a recipe meets dietary restrictions."
    );
  }

  const searchWords = words
    .filter(word =>
      word.length > 2 &&
      !ignoredWords.includes(word)
    )
    .map(singular);

  const matches = recipes
    .map(recipe => {
      const searchable = normalize(
        [
          recipe.name,
          ...(recipe.ingredients || [])
        ].join(" ")
      )
        .split(" ")
        .map(singular);

      const score = searchWords.filter(
        word => searchable.includes(word)
      ).length;

      return { recipe, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(item => item.recipe);

  if (matches.length > 0) {
    return reply(
      "🥕 I found some matching recipes! Check the full ingredient lists to see what else you need.",
      matches
    );
  }

  // Greetings
  if (/\b(hello|hi|hey)\b/.test(message)) {
    return reply(
      "Hello, chef! 👋 Would you like to discover a breakfast, lunch, dinner, dessert or snack recipe?"
    );
  }

  // Thank you
  if (/\b(thank|thanks)\b/.test(message)) {
    return reply(
      "You're welcome! 👨‍🍳 Have a wonderful cooking adventure!"
    );
  }

  // Default answer
  return reply(
    "I'm still learning! 🤔 Try asking me:\n\n" +
    "🍕 Show me pizza recipes\n" +
    "🍌 What can I make with bananas?\n" +
    "🍰 Suggest a dessert\n" +
    "🎲 Surprise me\n" +
    "🛡️ Give me cooking safety tips"
  );
}

export default function AskBilly() {

  const [messages, setMessages] = useState(
    () => [welcomeMessage()]
  );

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const bottomRef = useRef(null);
  const timeoutRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, [messages, typing]);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  function sendMessage(value) {

    const question = value.trim();

    if (!question || busyRef.current) return;

    busyRef.current = true;

    setMessages(previous => [
      ...previous,
      {
        role: "user",
        text: question,
        recipes: []
      }
    ]);

    setInput("");
    setTyping(true);

    timeoutRef.current = setTimeout(() => {

      const answer = getReply(question);

      setMessages(previous => [
        ...previous,
        answer
      ]);

      setTyping(false);
      busyRef.current = false;

    }, 650);
  }

  function clearChat() {
    clearTimeout(timeoutRef.current);
    busyRef.current = false;
    setMessages([welcomeMessage()]);
    setInput("");
    setTyping(false);
  }

  return (
    <div className="billy2-page">

      <header className="billy2-header">

        <Link to="/" className="billy2-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="billy2-main">

        <h1>🤖 Ask Billy 2.0</h1>

        <p>
          Your friendly cooking and recipe helper!
        </p>

        <section className="billy2-chat">

          <div className="billy2-chat-header">

            <div className="billy2-avatar">
              👨‍🍳
            </div>

            <div>
              <h2>Billy the Chef</h2>
              <small>🟢 Recipe Assistant</small>
            </div>

            <button
              className="billy2-clear"
              onClick={clearChat}
            >
              🗑️ Clear Chat
            </button>

          </div>

          <div
            className="billy2-messages"
            role="log"
            aria-live="polite"
          >

            {messages.map((message, index) => (

              <div
                key={index}
                className={`billy2-message ${message.role}`}
              >

                <span className="billy2-sender">
                  {message.role === "billy"
                    ? "👨‍🍳 Billy"
                    : "You"}
                </span>

                <div className="billy2-bubble">

                  <p>{message.text}</p>

                  {message.recipes.length > 0 && (

                    <div className="billy2-recipes">

                      {message.recipes.map(recipe => (

                        <Link
                          key={recipe.id}
                          to={`/recipes/${recipe.id}`}
                          className="billy2-recipe-card"
                        >

                          <img
                            src={recipe.image}
                            alt={recipe.name}
                            loading="lazy"
                            onError={event => {
                              event.currentTarget.style.display = "none";
                            }}
                          />

                          <div>

                            <strong>
                              {recipe.emoji} {recipe.name}
                            </strong>

                            <small>
                              ⏱️ {recipe.time}
                            </small>

                            <small>
                              📖 View Recipe →
                            </small>

                          </div>

                        </Link>

                      ))}

                    </div>

                  )}

                </div>

              </div>

            ))}

            {typing && (

              <div className="billy2-message billy">

                <div className="billy2-bubble">

                  <div
                    className="billy2-typing"
                    aria-label="Billy is typing"
                  >
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>

              </div>

            )}

            <div ref={bottomRef}></div>

          </div>

          <div className="billy2-suggestions">

            {suggestions.map(question => (

              <button
                key={question}
                disabled={typing}
                onClick={() => sendMessage(question)}
              >
                {question}
              </button>

            ))}

          </div>

          <form
            className="billy2-form"
            onSubmit={event => {
              event.preventDefault();
              sendMessage(input);
            }}
          >

            <input
              type="text"
              placeholder="Ask Billy a cooking question..."
              aria-label="Ask Billy a question"
              value={input}
              maxLength={300}
              onChange={event =>
                setInput(event.target.value)
              }
            />

            <button
              type="submit"
              disabled={!input.trim() || typing}
            >
              Send ➤
            </button>

          </form>

        </section>

        <nav className="billy2-quick-links">

          <Link to="/recipes">
            🍕 Recipes
          </Link>

          <Link to="/ingredient-finder">
            🥕 Ingredients
          </Link>

          <Link to="/cooking-timer">
            ⏱️ Timer
          </Link>

          <Link to="/favorites">
            ❤️ Favorites
          </Link>

        </nav>

        <div className="billy2-note">

          🛡️ Billy is a rule-based recipe helper.
          Never share personal information.
          Always ask a grown-up for help in the kitchen.

        </div>

      </main>

    </div>
  );
}
