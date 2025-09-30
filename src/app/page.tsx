// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">
        My Photo Showcase
      </h1>

      {/* Big picture */}
      <img
        src="lali1"
        alt="Big Photo"
        className="rounded-2xl shadow-xl max-w-2xl w-full mb-8"
      />

      {/* Small picture */}
      <img
        src="lali2"
        alt="Small Photo"
        className="rounded-lg shadow-md max-w-sm w-full"
      />
    </main>
  );
}
