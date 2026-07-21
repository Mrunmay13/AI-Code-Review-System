import { FaRocket } from "react-icons/fa";

function HeroSection() {
  return (
    <div className="mt-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 rounded-2xl p-6 shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-white">
            👋 Good Evening, Mrunmay
          </h1>

          <p className="mt-2 text-blue-100 text-base">
            Ready to review your code and build something amazing today?
          </p>

        </div>

        <div className="hidden lg:block">

          <FaRocket
            size={90}
            className="text-white opacity-80"
          />

        </div>

      </div>

    </div>
  );
}

export default HeroSection;