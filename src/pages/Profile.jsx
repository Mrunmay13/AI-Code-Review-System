function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="max-w-5xl mx-auto">

      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">

        <div className="flex items-center gap-8">

          <img
            src="https://ui-avatars.com/api/?name=Mrunmay&background=2563eb&color=fff&size=256"
            className="w-36 h-36 rounded-full border-4 border-blue-600"
          />

          <div>

            <h1 className="text-4xl font-bold text-white">
              {user?.name}
            </h1>

            <p className="text-slate-400 mt-2">
              {user?.email}
            </p>

            <button
              className="mt-6 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
            >
              Edit Profile
            </button>

          </div>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-slate-400">Phone</h3>
          <p className="text-xl mt-2">Not Added</p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-slate-400">Github</h3>
          <p className="text-xl mt-2">Not Added</p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-slate-400">LinkedIn</h3>
          <p className="text-xl mt-2">Not Added</p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-slate-400">Portfolio</h3>
          <p className="text-xl mt-2">Not Added</p>
        </div>

      </div>

    </div>
  );
}

export default Profile;