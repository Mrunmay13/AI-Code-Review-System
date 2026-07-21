import { useContext } from "react";
import { HistoryContext } from "../context/HistoryContext";

function Security() {

    const { history } = useContext(HistoryContext);

    const latest = history[0];

    if (!latest) {

        return (

            <div className="text-white">

                <h1 className="text-4xl font-bold mb-6">

                    Security Dashboard

                </h1>

                <div className="bg-slate-900 p-8 rounded-xl">

                    No reviews available.

                </div>

            </div>

        );

    }

    return (

        <div className="space-y-6">

            <h1 className="text-4xl font-bold text-white">

                Security Dashboard

            </h1>

            <div className="grid grid-cols-4 gap-5">

                <div className="bg-green-600 rounded-xl p-6">

                    <p className="text-sm">

                        Security Score

                    </p>

                    <h2 className="text-4xl font-bold">

                        {latest.score}%

                    </h2>

                </div>

                <div className="bg-red-600 rounded-xl p-6">

                    <p>Critical</p>

                    <h2 className="text-4xl font-bold">

                        0

                    </h2>

                </div>

                <div className="bg-yellow-500 rounded-xl p-6">

                    <p>Medium</p>

                    <h2 className="text-4xl font-bold">

                        {latest.issues}

                    </h2>

                </div>

                <div className="bg-blue-600 rounded-xl p-6">

                    <p>Language</p>

                    <h2 className="text-3xl font-bold">

                        {latest.language}

                    </h2>

                </div>

            </div>

            <div className="bg-slate-900 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-4">

                    Security Analysis

                </h2>

                <p className="text-slate-300 whitespace-pre-wrap">

                    {latest.security}

                </p>

            </div>

            <div className="bg-slate-900 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-4">

                    Performance Analysis

                </h2>

                <p className="text-slate-300 whitespace-pre-wrap">

                    {latest.performance}

                </p>

            </div>

        </div>

    );

}

export default Security;