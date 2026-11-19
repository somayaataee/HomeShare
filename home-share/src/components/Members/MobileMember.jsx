import { ChevronRightIcon, XIcon } from "@animateicons/react/lucide";
// import mobileImage from '../../assets/images/2.jpg';
import { useState } from "react";

export default function MobileMember({members}){

    const [selectMember,setSelectMember]=useState(null);
    return(
    <div className="md:hidden">
        {/* mobile list */}
            <div className=" items-center justify-between  p-2">
                <div className=" space-y-3">
                    {members.map((member)=>{
                        return(
                        <button onClick={()=>setSelectMember(member)}
                         key={member.id} className="w-full flex items-center justify-between
                         p-3 rounded-xl bg-slate-800/60 border border-white/10 hover:bg-gray-400/20 hover:rounded-2xl">
                            
                            <div className="flex items-center gap-3 ">
                                <img className="w-15 h-15 rounded-full items-center object-cover" src={member.picture} alt="" />
                                <div className="text-left">
                                    <h3>{member.name}</h3>
                                    <span>{member.role}</span>
                                </div>
                            </div>
                            <ChevronRightIcon/>
                        </button>
                        )
                    })}
                </div>    
        </div>
        {/*======== modal============ */}
        {selectMember && (
            <div className=" bg-black/70  p-4 rounded-2xl inset-0 z-50 fixed backdrop-blur-sm">

                <div className="flex justify-end rounded-full p-3 ">
                  <button className=" " onClick={()=>setSelectMember(null)}> <XIcon/>  </button>
                </div>
                {/* -===-profile */}

                <div className=" flex flex-col  items-center justify-center p-10 rounded-2xl">
                    <img className="size-30 rounded-full" src={selectMember.picture} alt="" />
                    <h1>{selectMember.name}</h1>
                    <span>{selectMember.role}</span>
                </div>
                {/* ----details */}
                <div className="p-4">
                    <div className="flex justify-between ">
                        <span>Email</span>
                        <span>{selectMember.Email}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Role</span>
                        <span>{selectMember.role}</span>
                    </div>
                    <div className="flex justify-between ">
                        <span>Status</span>
                        <span>{selectMember.status}</span>
                    </div>
                    <div className="flex justify-between ">
                        <span>Joined</span>
                        <span>{selectMember.name}</span>
                    </div>
            </div>
            <div className="items-center justify-center flex gap-5 my-10">
                <button onClick={()=>selectMember('')} className="bg-blue-500 px-10 py-2 rounded-2xl">Edit</button>
                <button onClick={()=>setSelectMember(null)} className="bg-red-500 px-10 py-2 rounded-2xl">Delete</button>
            </div>
        </div>
        )}
        
    </div>
    )
}

// -------------------practice=-------------


//             {/* Member Details Modal */}

//             {selectedMember && (

//                 <div className="fixed inset-0 z-50 bg-black/70
//                 backdrop-blur-sm flex items-center justify-center p-4">

//                     <div className="bg-slate-900 border border-white/10
//                     rounded-2xl w-full max-w-md p-5">

//                         {/* Header */}

//                         <div className="flex justify-end">

//                             <button onClick={() => setSelectedMember(null)}>
//                                 <X size={22} />
//                             </button>

//                         </div>

//                         {/* Profile */}

//                         <div className="flex flex-col items-center">

//                             <img
//                                 src={selectedMember.picture}
//                                 alt={selectedMember.name}
//                                 className="w-20 h-20 rounded-full object-cover"
//                             />

//                             <h2 className="text-xl font-bold text-white mt-3 capitalize">
//                                 {selectedMember.name}
//                             </h2>

//                             <span className="text-blue-300 text-sm mt-1">
//                                 {selectedMember.role}
//                             </span>

//                         </div>

//                         {/* Information */}

//                         <div className="mt-7 space-y-4 text-sm">

//                             <div className="flex justify-between">
//                                 <span className="text-slate-400">Monthly Share</span>
//                                 <span className="text-white">{selectedMember.share}</span>
//                             </div>

//                             <div className="flex justify-between">
//                                 <span className="text-slate-400">Role</span>
//                                 <span className="text-white">{selectedMember.role}</span>
//                             </div>

//                             <div className="flex justify-between">
//                                 <span className="text-slate-400">Payment</span>
//                                 <span className="text-white capitalize">
//                                     {selectedMember.status}
//                                 </span>
//                             </div>

//                         </div>

//                         {/* Actions */}

//                         <div className="grid grid-cols-2 gap-3 mt-7">

//                             <button className="bg-blue-600 text-white rounded-lg py-3">
//                                 Edit
//                             </button>

//                             <button
//                                 onClick={() => {
//                                     onDelete(selectedMember.id);
//                                     setSelectedMember(null);
//                                 }}
//                                 className="bg-red-600 text-white rounded-lg py-3
//                                 flex items-center justify-center gap-2"
//                             >
//                                 <Trash size={16} />
//                                 Delete
//                             </button>

//                         </div>

//                         <button
//                             onClick={() => setSelectedMember(null)}
//                             className="w-full border border-white/20
//                             text-white rounded-lg py-3 mt-3"
//                         >
//                             Close
//                         </button>

//                     </div>

//                 </div>

//             )}

//         </div>
//     );
// }