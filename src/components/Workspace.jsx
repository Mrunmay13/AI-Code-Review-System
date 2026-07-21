import CodeEditor from "./CodeEditor";
import ReviewPanel from "./ReviewPanel";
import ControlPanel from "./ControlPanel";

function Workspace() {

  return (

    <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">

      {/* LEFT */}

      <div className="xl:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">

        <div className="border-b border-slate-800 p-4">

          <ControlPanel />

        </div>

        <div className="p-4">
  <CodeEditor />
</div>
      </div>

      {/* RIGHT */}

      <div className="xl:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg">

        <ReviewPanel />

      </div>

    </div>

  );

}

export default Workspace;