import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl text-center bg-white rounded-2xl shadow-lg p-8">
        <Image
          src="/techifyhub.jpg"
          alt="TechifyHub Logo"
          width={150}
          height={150}
          className="mx-auto rounded-full"
        />
        <h1 className="text-4xl font-bold mt-4">Welcome to TechifyHub</h1>
        <p className="mt-2 text-gray-600">
          Your destination for tech news, tutorials, and innovative solutions.
        </p>

        <h2 className="mt-6 text-2xl font-semibold">Our Features</h2>
        <ul className="mt-2 text-gray-700 list-disc list-inside">
          <li>Latest Technology Updates</li>
          <li>Web & App Development Tutorials</li>
          <li>Tech Reviews & Insights</li>
          <li>Community Support & Tips</li>
        </ul>

        <button className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600">
          Explore Now
        </button>
      </div>
    </main>
  );
}
