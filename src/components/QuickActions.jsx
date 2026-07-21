import {
  FaUpload,
  FaHistory,
  FaRobot,
  FaGithub
} from "react-icons/fa";

function QuickActions() {

  const actions = [

    {
      title:"Upload Code",
      icon:<FaUpload />,
      color:"bg-blue-600"
    },

    {
      title:"AI Review",
      icon:<FaRobot />,
      color:"bg-green-600"
    },

    {
      title:"History",
      icon:<FaHistory />,
      color:"bg-purple-600"
    },

    {
      title:"GitHub",
      icon:<FaGithub />,
      color:"bg-slate-700"
    }

  ];

  return (

<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">

{actions.map((item,index)=>(

<div
key={index}
className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:scale-105 transition cursor-pointer"
>

<div className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl`}>

{item.icon}

</div>

<h2 className="mt-5 text-lg font-semibold">

{item.title}

</h2>

</div>

))}

</div>

  )

}

export default QuickActions;