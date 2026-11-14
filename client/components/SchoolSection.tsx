import Link from "next/link";

const schools = [
  {
    id: 1,
    name: "ABC Public School",
    location: "Local School",
    href: "/schools/1",
  },
  {
    id: 2,
    name: "XYZ Academy",
    location: "Local School",
    href: "/schools/2",
  },
  {
    id: 3,
    name: "Green Valley School",
    location: "Local School",
    href: "/schools/3",
  },
];

export default function SchoolSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-semibold text-blue-700">
              Find the right essentials
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              Shop by School
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Select your school to quickly find uniforms, books, footwear,
              stationery and other products required by your school.
            </p>
          </div>

          <Link
            href="/schools"
            className="font-semibold text-blue-700 hover:text-blue-800"
          >
            View all schools →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {schools.map((school) => (
            <Link
              key={school.id}
              href={school.href}
              className="group rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-xl font-bold text-blue-700">
                {school.name.charAt(0)}
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900 group-hover:text-blue-700">
                {school.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {school.location}
              </p>

              <p className="mt-5 font-semibold text-blue-700">
                View school products →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}