function StatsCard({ title, value, icon }) {
  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition duration-300 hover:-translate-y-1">

      <div className="text-4xl mb-3">
        {icon}
      </div>

      <h2 className="text-slate-400">
        {title}
      </h2>

      <h1 className="text-3xl font-bold mt-2">
        {value}
      </h1>

    </div>

  );
}

export default StatsCard;