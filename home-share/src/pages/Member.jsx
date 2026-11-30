
import Sidbar from "../components/Layout/Sidbar";
import member1 from "../assets/images/2.jpg";
import member2 from "../assets/images/3.png";
import member3 from "../assets/images/4.png";

import { PlusIcon, Trash, XIcon } from "@animateicons/react/lucide";
import MobileMember from "../components/Members/MobileMember";

import { useState } from "react";

//Initial Members Data
const memberData = [
    {
        id: 1,
        picture: member1,
        name: "hasib",
        share: "50%",
        status: "paid",
        role: "Admin",
        Email: "hasib@gmail.com"
    },
    {
        id: 2,
        picture: member2,
        name: "somaya",
        share: "30%",
        status: "unpaid",
        role: "Member",
        Email: "somaya@gmail.com"
    },
    {
        id: 3,
        picture: member3,
        name: "hasib",
        share: "20%",
        status: "paid",
        role: "manager",
        Email: "hasib@gmail.com"
    }
];

const head = [
    "MEMBER",
    "MONTHLY-SHARE",
    "ROLE",
    "STATUS",
    "ACTION"
];

export default function Member() {

    // States
    const [members, setMembers] = useState(memberData);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        monthlyShare: "",
        role: "Member",
        status: "unpaid"
    });


    //  Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    // Add New Member
    const handleAddMember = (e) => {
        e.preventDefault();

        const newMember = {
            id: Date.now(),
            picture: null,
            name: formData.name.trim(),
            share: `${formData.monthlyShare}%`,
            status: formData.status,
            role: formData.role,
            Email: formData.email.trim()
        };

        // Add new member to members array
        setMembers(prev => [...prev, newMember]);

        // Reset form fields
        setFormData({
            name: "",
            email: "",
            monthlyShare: "",
            role: "Member",
            status: "unpaid"
        });
        setIsAddOpen(false);
    };


    //  Delete Member
    const handleDeleteMember = (id) => {
        setMembers(prev =>
            prev.filter(member => member.id !== id)
        );
    };


    //  Update Member
    function handleUpdate(updateMember) {
        setMembers(prev =>
            prev.map(member =>
                member.id === updateMember.id
                    ? updateMember
                    : member
            )
        );
    }


    // Close Modal
    const handleCloseModal = () => {
        setIsAddOpen(false);

        setFormData({
            name: "",
            email: "",
            monthlyShare: "",
            role: "Member",
            status: "unpaid"
        });
    };

    return (
        <div className="min-h-screen flex">

            <div className="md:block hidden">
                <Sidbar />
            </div>

            <main className="flex-1 min-w-0 md:ml-77 mx-10 my-6">

                {/* Header */}

                <header className="flex justify-between my-8 md:my-0">

                    <div>
                        <h1 className="font-bold text-xl">
                            Member
                        </h1>

                        <p>All members</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsAddOpen(true)}
                        className="bg-blue-700 px-2 rounded h-10 shrink-0 flex items-center gap-2"
                    >
                        <PlusIcon />
                        Add Member
                    </button>

                </header>


                {/* ======== Desktop Members Table */}

                <div className="hidden md:block my-5 rounded-2xl border border-white/20 bg-blue-900/30 p-4 sm:p-6">

                    <div className="mb-5 gap-3">

                        <h2 className="text-lg font-semibold text-white">
                            All Members
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            {members.length} members in your home
                        </p>

                    </div>

                    <hr className="mb-5 border-white/20" />

                    <div className="overflow-x-auto rounded-xl border border-white/20">

                        <table className="w-full min-w-[650px] text-left text-sm text-slate-200">

                            <thead className="bg-gray-500/80 text-xs uppercase tracking-wider text-white">

                                <tr>
                                    {head.map(headItem => (
                                        <th
                                            className="whitespace-nowrap px-5 py-4 font-medium"
                                            key={headItem}
                                        >
                                            {headItem}
                                        </th>
                                    ))}
                                </tr>

                            </thead>


                            <tbody className="divide-y divide-slate-700/60">

                                {/* Use members State instead of memberData */}

                                {members.map(memberItem => (

                                    <tr
                                        key={memberItem.id}
                                        className="transition-colors duration-200 hover:bg-slate-700/50"
                                    >

                                        {/* Member Name and Picture */}

                                        <td className="whitespace-nowrap px-5 py-4 font-medium text-white">

                                            <div className="flex items-center gap-3">

                                                {memberItem.picture ? (

                                                    <img
                                                        className="h-10 w-10 rounded-full object-cover"
                                                        src={memberItem.picture}
                                                        alt={memberItem.name}
                                                    />

                                                ) : (

                                                    // Default avatar for new members

                                                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center uppercase">
                                                        {memberItem.name.charAt(0)}
                                                    </div>

                                                )}

                                                {memberItem.name}

                                            </div>

                                        </td>


                                        {/* Monthly Share */}

                                        <td className="whitespace-nowrap px-5 py-4">
                                            {memberItem.share}
                                        </td>


                                        {/* Role */}

                                        <td className="whitespace-nowrap px-5 py-4">

                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                memberItem.role === "Admin"
                                                    ? "bg-blue-700/70 text-blue-200"
                                                    : "bg-purple-500/30 text-slate-300"
                                            }`}>
                                                {memberItem.role}
                                            </span>

                                        </td>


                                        {/* Status */}

                                        <td className="whitespace-nowrap px-5 py-4">

                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                memberItem.status === "paid"
                                                    ? "bg-emerald-500/15 text-emerald-400"
                                                    : "bg-amber-500/15 text-red-400"
                                            }`}>
                                                {memberItem.status}
                                            </span>

                                        </td>


                                        {/* Delete Button */}

                                        <td className="whitespace-nowrap px-5 py-4">

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteMember(memberItem.id)}
                                                className="text-red-400 hover:text-red-300"
                                                aria-label="Delete member"
                                            >
                                                <Trash size={16} />
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* ======= Mobile Members*/}

                <MobileMember
                    members={members}
                    onUpdate={handleUpdate}
                    onDelete={handleDeleteMember}
                />


                {/* ======= Add Member Modal*/}

                {isAddOpen && (

                    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

                        <div className="bg-slate-900 p-6 rounded-2xl w-full max-w-md">

                            {/* Modal Header */}

                            <div className="flex justify-between mb-6">

                                <h2 className="text-xl font-bold">
                                    Add New Member
                                </h2>

                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                >
                                    <XIcon />
                                </button>

                            </div>


                            {/* --===Add Member Form */}

                            <form
                                onSubmit={handleAddMember}
                                className="flex flex-col gap-3"
                            >

                                {/* Name */}

                                <label htmlFor="name">
                                    Name
                                </label>

                                <input
                                    className="inputAddMemberStyle"
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Your Name..."
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />


                                {/* Email */}

                                <label htmlFor="email">
                                    Email
                                </label>

                                <input
                                    className="inputAddMemberStyle"
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Your Email..."
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />


                                {/* Monthly Share */}

                                <label htmlFor="monthlyShare">
                                    Monthly Share (%)
                                </label>

                                <input
                                    className="inputAddMemberStyle"
                                    type="number"
                                    id="monthlyShare"
                                    name="monthlyShare"
                                    placeholder="e.g. 30"
                                    min="0"
                                    max="100"
                                    value={formData.monthlyShare}
                                    onChange={handleChange}
                                    required
                                />


                                {/* Role */}

                                <label htmlFor="role">
                                    Role
                                </label>

                                <select
                                    className="inputAddMemberStyle"
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                >
                                    <option value="Admin">
                                        Admin
                                    </option>

                                    <option value="Member">
                                        Member
                                    </option>

                                </select>


                                {/* Status */}

                                <label htmlFor="status">
                                    Status
                                </label>

                                <select
                                    className="inputAddMemberStyle"
                                    id="status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="paid">
                                        Paid
                                    </option>

                                    <option value="unpaid">
                                        Unpaid
                                    </option>

                                </select>


                                {/* Form Buttons */}

                                <div className="flex justify-between mt-5">

                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="bg-white text-black p-2 rounded-xl"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="bg-blue-600 px-5 py-2 rounded-xl hover:bg-blue-700"
                                    >
                                        Add
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                )}

            </main>

        </div>
    );
}
