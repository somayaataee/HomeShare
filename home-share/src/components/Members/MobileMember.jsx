import { ChevronRightIcon, XIcon } from "@animateicons/react/lucide";
import { useState } from "react";

export default function MobileMember({members,onDelete,onUpdate}){

    const [selectMember,setSelectMember]=useState(null);
    const [isEditing,setIsEditing]=useState();
    const [editForm,setEditForm]=useState();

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
                {isEditing ? (
                <div className="p-4 space-y-4">
                    <input
                        value={editForm.name || ""}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                name: e.target.value
                            })
                        }
                        placeholder="Name"
                        className="w-full p-3 rounded-xl bg-slate-700" />

                    <input
                        value={editForm.Email || ""}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                Email: e.target.value
                            })
                        }
                        placeholder="Email"
                        className="w-full p-3 rounded-xl bg-slate-700"
                    />

                    <input
                        value={editForm.role || ""}
                        onChange={(e) =>
                            setEditForm({
                                ...editForm,
                                role: e.target.value
                            })
                        }
                        placeholder="Role"
                        className="w-full p-3 rounded-xl bg-slate-700"
                    />
                </div>
            ) : (
            <div className="p-4">

                <div className="flex justify-between">
                    <span>Email</span>
                    <span>{selectMember.Email}</span>
                </div>

                <div className="flex justify-between">
                    <span>Role</span>
                    <span>{selectMember.role}</span>
                </div>

                <div className="flex justify-between">
                    <span>Status</span>
                    <span>{selectMember.status}</span>
                </div>

                <div className="flex justify-between">
                    <span>Joined</span>
                    <span>{selectMember.name}</span>
                </div>

            </div>
        )}
           {isEditing ? (
                <div className="flex gap-5 justify-center my-10">

                    <button
                        onClick={() => {
                            onUpdate(editForm);
                            setSelectMember(editForm);
                            setIsEditing(false);
                        }}
                        className="bg-green-500 px-10 py-2 rounded-2xl">
                        Save
                    </button>
                    <button
                        onClick={() => setIsEditing(false)}
                        className="bg-gray-500 px-10 py-2 rounded-2xl">
                        Cancel
                    </button>
                </div>
            ) : (
            <div className="flex gap-5 justify-center my-10">
                <button
                    onClick={() => {
                        setEditForm({ ...selectMember });
                        setIsEditing(true);
                    }}
                    className="bg-blue-500 px-10 py-2 rounded-2xl">
                    Edit
                </button>

                <button
                    onClick={() => {
                        onDelete(selectMember.id);
                        setSelectMember(null);
                    }}
                    className="bg-red-500 px-10 py-2 rounded-2xl"
                >
                    Delete
                </button>
            </div>
        )}
        </div>
        )}
        
    </div>
    )
}