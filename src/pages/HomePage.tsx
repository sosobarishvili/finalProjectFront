import { useEffect, useState } from "react";
import TagCloud from "../components/TagCloud";
import { inventoryApi, tagsApi } from "../api"; // Import from the corrected api file
import type { Inventory, Tag } from "../types"; // Import types

const HomePage = () => {
  const [latest, setLatest] = useState<Inventory[]>([]);
  const [popular, setPopular] = useState<Inventory[]>([]);
  const [tags, setTags] = useState<Tag[]>([]); // Use the Tag type

  useEffect(() => {
    // Use the new API functions
    inventoryApi.getLatest().then(setLatest);
    inventoryApi.getPopular().then(setPopular);
    tagsApi.getTags().then(setTags);
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Inventory App</h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">Latest Inventories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {latest.map((inv) => (
            <div key={inv.id} className="bg-gray-800 p-4 rounded-lg text-white">
              <h3 className="font-bold">{inv.title}</h3>
              <p className="text-sm">{inv.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Popular Inventories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {popular.map((inv) => (
            <div key={inv.id} className="bg-gray-800 p-4 rounded-lg text-white">
              <h3 className="font-bold">{inv.title}</h3>
              <p className="text-sm">{inv.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Tags</h2>
        <TagCloud tags={tags.map(tag => tag.name)} />
      </section>
    </div>
  );
};

export default HomePage;