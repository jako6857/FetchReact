import React, { useEffect, useState } from "react";

interface CategorySelectorProps {
  setCategory: (category: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ setCategory }) => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://v2.jokeapi.dev/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.categories.filter((c: string) => c !== "Any")));
  }, []);

  return (
    <select onChange={(e) => setCategory(e.target.value)}>
      <option value="random">Random</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
};

export default CategorySelector;
