import { useEffect, useState } from "react";
import RestaurantCard from './components/RestaurantCard'
import LeaderBanner from './components/LeaderBanner'
import Countdown from './components/Countdown'

const starting = [
  { id: "1", name: "Pizza Palace", emoji: "🍕" },
  { id: "2", name: "Sushi World", emoji: "🍣" },
  { id: "3", name: "Taco Town", emoji: "🌮" },
  { id: "4", name: "Burger Barn", emoji: "🍔" },
];

const RESTAURANTS_STORAGE_KEY = "lunch-roulette-restaurants";

const restaurantEmojiRules = [
  { pattern: /\b(pizza|pizzeria)\b/i, emoji: "🍕" },
  { pattern: /\b(sushi|sashimi)\b/i, emoji: "🍣" },
  { pattern: /\b(taco|taqueria|mexican)\b/i, emoji: "🌮" },
  { pattern: /\b(burger|hamburger)\b/i, emoji: "🍔" },
  { pattern: /\bcurry\b/i, emoji: "🍛" },
  { pattern: /\b(ramen|noodle)\b/i, emoji: "🍜" },
  { pattern: /\b(pasta|italian)\b/i, emoji: "🍝" },
  { pattern: /\b(ice cream|gelato)\b/i, emoji: "🍦" },
  { pattern: /\b(cafe|café|coffee)\b/i, emoji: "☕" },
  { pattern: /\b(bakery|bread|croissant)\b/i, emoji: "🥐" },
  { pattern: /\b(barbecue|bbq|grill)\b/i, emoji: "🍖" },
  { pattern: /\b(seafood|fish)\b/i, emoji: "🐟" },
  { pattern: /\b(salad|vegan)\b/i, emoji: "🥗" },
  { pattern: /\b(dumpling|chinese)\b/i, emoji: "🥟" },
];

function getRestaurantEmoji(name) {
  return restaurantEmojiRules.find(rule => rule.pattern.test(name))?.emoji ?? "🍽️";
}

function getStartingRestaurants() {
  const savedRestaurants = localStorage.getItem(RESTAURANTS_STORAGE_KEY);
  if (savedRestaurants === null) return starting;

  try {
    const parsedRestaurants = JSON.parse(savedRestaurants);
    if (Array.isArray(parsedRestaurants)) return parsedRestaurants;
    console.error("Saved restaurants are not in the expected format.");
  } catch (error) {
    console.error("Could not read saved restaurants.", error);
  }

  return starting;
}

export default function App() {
  const [restaurants, setRestaurants] = useState(getStartingRestaurants);
  const [votes, setVotes] = useState({});
  const [text, setText] = useState("");

  const leader = restaurants.reduce((currentLeader, restaurant) => (
    (votes[restaurant.id] ?? 0) > (votes[currentLeader.id] ?? 0)
      ? restaurant
      : currentLeader
  ), restaurants[0]);
  const hasVotes = Object.values(votes).some(count => count > 0);

  useEffect(() => {
    localStorage.setItem(RESTAURANTS_STORAGE_KEY, JSON.stringify(restaurants));
  }, [restaurants]);

  useEffect(() => {
    document.title = hasVotes ? `👑 ${leader.name}` : "Lunch Roulette";
  }, [hasVotes, leader]);


  function vote(id) {
    setVotes(previousVotes => ({
      ...previousVotes,
      [id]: (previousVotes[id] ?? 0) + 1,
    }));
  }

  function removeVote(id) {
    setVotes(previousVotes => {
      const currentCount = previousVotes[id] ?? 0;
      if (currentCount === 0) return previousVotes;

      return { ...previousVotes, [id]: currentCount - 1 };
    });
  }

  function removeRestaurant(id) {
    setRestaurants(previousRestaurants =>
      previousRestaurants.filter(restaurant => restaurant.id !== id)
    );
    setVotes(previousVotes => {
      const remainingVotes = { ...previousVotes };
      delete remainingVotes[id];
      return remainingVotes;
    });
  }

  function add() {
    const newOne = {
      id: crypto.randomUUID(),
      name: text,
      emoji: getRestaurantEmoji(text),
    };
    setRestaurants([newOne, ...restaurants]);
    setVotes({ ...votes, [newOne.id]: 0 });
    setText("");
  }

  return (
    <main className="app">
      <header className="page-header">
        <p className="eyebrow">LUNCH ROULETTE</p>
        <h1>What's for lunch?</h1>
        <p>Vote for a restaurant and see which one comes out on top.</p>
      </header>
      <Countdown />
      <LeaderBanner leader={hasVotes ? leader : null} />
      <section className="restaurant-grid" aria-label="Restaurants">
        {restaurants.map(r => (
          <RestaurantCard key={r.id}
            name={r.name} emoji={r.emoji}
            count={votes[r.id] ?? 0}
            onVote={() => vote(r.id)}
            onRemoveVote={() => removeVote(r.id)}
            onRemoveRestaurant={() => removeRestaurant(r.id)}
          />
        ))}
      </section>
      <form onSubmit={(e) => {
        e.preventDefault();
        add();
      }} className="add-form">
        <input value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Suggest a restaurant" />
        <button>Add</button>
      </form>
    </main>
  )
}