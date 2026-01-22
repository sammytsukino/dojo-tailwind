import { useState } from "react";

export default function App() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-12">
      <div className="bg-zinc-200 p-6 rounded-lg shadow-md">
        <p className="text-base font-bold">
          "I've decided that from now on, I'm not going to regret anything. Not
          ever again."
        </p>
      </div>

      <div className="flex gap-4 items-center justify-center">
        <div className="w-[50px] h-[50px] bg-red-500"></div>
        <div className="w-[50px] h-[50px] bg-blue-500"></div>
        <div className="w-[50px] h-[50px] bg-green-500"></div>
      </div>

      <div className="flex justify-center">
        <button className="bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 text-white px-6 py-3 rounded-lg">
          Magical Transformation
        </button>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-normal leading-relaxed">
          Magical girls fight witches inside these twisted, dark labyrinths.
        </p>
        <p className="text-lg font-medium leading-relaxed">
          As long as this Soul Gem doesn't shatter, I can't even feel the pain.
        </p>
        <p className="text-2xl font-bold leading-relaxed">
          Don't give up until the very end! Justice always prevails!
        </p>
      </div>

      <div className="bg-blue-200 md:bg-blue-300 lg:bg-blue-400 p-6 rounded-lg">
        <p className="text-sm md:text-lg lg:text-2xl">
          Kyubey changes its presence depending on your device ／人◕ ‿‿ ◕人＼
        </p>
      </div>

      <div className="flex justify-center">
        <div className="max-w-sm bg-white rounded-xl shadow overflow-hidden">
          <img
            src="src\assets\soul-gem.jpg"
            alt="Soul Gem"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-2">Soul Gem</h3>
            <p className="text-gray-600">
              A shining gem that holds my wish and my very soul. I'll protect it
              with my life.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`${isActive ? "bg-green-500" : "bg-blue-500"} text-white px-6 py-3 rounded-lg transition-colors duration-300`}
        >
          {isActive ? "Transformed" : "Ready to fight"}
        </button>
      </div>

      <div className="max-w-md mx-auto space-y-2">
        <div className="p-4 bg-white rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
          Madoka Kaname - The pink archer
        </div>
        <div className="p-4 bg-white rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
          Homura Akemi - The time traveler
        </div>
        <div className="p-4 bg-white rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
          Sayaka Miki - The blue swordswoman
        </div>
        <div className="p-4 bg-white rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
          Mami Tomoe - The veteran mentor
        </div>
        <div className="p-4 bg-white rounded-lg hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
          Kyoko Sakura - The spear fighter
        </div>
      </div>

      <nav className="bg-blue-500 p-4 rounded-lg">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <img
            src="src\assets\logo-madoka.png"
            alt="Madoka Magica"
            className="h-12 object-contain"
          />
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <a href="#" className="text-white hover:text-blue-200">
              Missions
            </a>
            <a href="#" className="text-white hover:text-blue-200">
              Witches
            </a>
            <a href="#" className="text-white hover:text-blue-200">
              Soul Gems
            </a>
          </div>
        </div>
      </nav>

      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-500 p-4 shadow-lg">
          <div className="container mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="text-white text-2xl font-bold">
              Puella Magi Profile
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-6">
              <a
                href="#"
                className="text-white hover:text-blue-200 transition-colors"
              >
                Home
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-200 transition-colors"
              >
                Battles
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-200 transition-colors"
              >
                Settings
              </a>
            </div>
          </div>
        </nav>

        <div className="container mx-auto p-8 space-y-8">
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src="src\assets\icon-sayaka.png"
                alt="Magical Girl"
                className="w-32 h-32 rounded-full object-cover shadow-md"
              />
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  Sayaka Miki
                </h1>
                <p className="text-gray-600 text-lg mb-4">
                  A sword-wielding magical girl with the power of rapid healing.
                  My wish was to heal the one I love. I'll fight for justice, no
                  matter the cost.
                </p>
                <button
                  onClick={() => setIsActive(!isActive)}
                  className={`${isActive ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"} text-white px-6 py-3 rounded-lg transition-all duration-300 shadow-md`}
                >
                  {isActive ? "Transformed" : "Ready to Transform"}
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Recent Combat Log
            </h2>
            <div className="space-y-3">
              <div className="bg-white p-5 rounded-lg shadow hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
                <h3 className="font-semibold text-lg">
                  Defeated a witch at the hospital
                </h3>
                <p className="text-sm text-gray-500 mt-1">2 hours ago</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
                <h3 className="font-semibold text-lg">
                  Purified Soul Gem using Grief Seeds
                </h3>
                <p className="text-sm text-gray-500 mt-1">1 day ago</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
                <h3 className="font-semibold text-lg">
                  Rescued a group of people from a labyrinth
                </h3>
                <p className="text-sm text-gray-500 mt-1">3 days ago</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
                <h3 className="font-semibold text-lg">
                  Tea meeting with Mami-senpai
                </h3>
                <p className="text-sm text-gray-500 mt-1">5 days ago</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 cursor-pointer">
                <h3 className="font-semibold text-lg">
                  Training session with Homura-chan
                </h3>
                <p className="text-sm text-gray-500 mt-1">1 week ago</p>
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold text-blue-500">42</p>
              <p className="text-gray-600 mt-2">Witches Defeated</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold text-green-500">156</p>
              <p className="text-gray-600 mt-2">People Saved</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold text-purple-500">8</p>
              <p className="text-gray-600 mt-2">Grief Seeds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
