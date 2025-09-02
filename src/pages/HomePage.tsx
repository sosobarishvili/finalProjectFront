import { useEffect, useState } from "react";
import axios from "axios";
import TagCloud from "../components/TagCloud";

// It's good practice to define a type for your data
interface Inventory {
  id: string | number;
  title: string;
  description?: string;
}

const HomePage = () => {
  const [latest, setLatest] = useState<Inventory[]>([]);
  const [popular, setPopular] = useState<Inventory[]>([]);
  const [tags, setTags] = useState([]); // Assuming tags are also an array

  useEffect(() => {
    axios.get("/api/inventories/latest").then(res => setLatest(res.data));
    axios.get("/api/inventories/popular").then(res => setPopular(res.data));
    axios.get("/api/tags").then(res => setTags(res.data));
  }, []);

  return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Inventory App</h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">Latest Inventories</h2>
        <div className="grid grid-cols-3 gap-4">
          {/* ✅ ADD THIS CHECK */}
          {Array.isArray(latest) && latest.map((inv) => (
            <div key={inv.id} className="bg-gray-800 p-4 rounded-lg">
              <h3 className="font-bold">{inv.title}</h3>
              <p className="text-sm">{inv.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Popular Inventories</h2>
        <div className="grid grid-cols-3 gap-4">
          {/* ✅ ADD THIS CHECK HERE TOO */}
          {Array.isArray(popular) && popular.map((inv) => (
            <div key={inv.id} className="bg-gray-800 p-4 rounded-lg">
              <h3 className="font-bold">{inv.title}</h3>
              <p className="text-sm">{inv.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Tags</h2>
        {/* You may want a check here too if tags can ever not be an array */}
        {Array.isArray(tags) && <TagCloud tags={tags} />}
      </section>
    </div>
  );
};

export default HomePage;