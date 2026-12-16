
function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-5xl font-bold text-blue-600">
        Welcome to My Website
      </h1>

      <p className="text-gray-600 text-lg mt-4">
        Discover our services and explore what we offer.
      </p>

      <button className="bg-blue-600 text-white px-8 py-3 rounded-lg mt-6 hover:bg-blue-800">
        Get Started
      </button>

    </div>
  );
}

export default Home;
