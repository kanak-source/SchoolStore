"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

const categories = [
  { name: "All Categories", value: "" },
  { name: "Uniforms", value: "uniforms" },
  { name: "Books", value: "books" },
  { name: "Footwear", value: "footwear" },
  { name: "Stationery", value: "stationery" },
  { name: "Accessories", value: "accessories" },
];

const schools = [
  { name: "All Schools", value: "" },
  { name: "ABC Public School", value: "abc-public-school" },
  { name: "XYZ Academy", value: "xyz-academy" },
  { name: "Green Valley School", value: "green-valley-school" },
];

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");

  function updateFilter(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    router.push(`/products?${params.toString()}`);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateFilter("search", search.trim());
  }

  function clearFilters() {
    setSearch("");
    router.push("/products");
  }

  return (
    <div className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
      <form
        onSubmit={handleSearch}
        className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr_auto]"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
          />

          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Search
          </button>
        </div>

        <select
          value={searchParams.get("category") ?? ""}
          onChange={(event) =>
            updateFilter("category", event.target.value)
          }
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
        >
          {categories.map((category) => (
            <option key={category.value} value={category.value}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get("school") ?? ""}
          onChange={(event) =>
            updateFilter("school", event.target.value)
          }
          className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
        >
          {schools.map((school) => (
            <option key={school.value} value={school.value}>
              {school.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={clearFilters}
          className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100"
        >
          Clear
        </button>
      </form>
    </div>
  );
}