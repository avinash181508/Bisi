import { useState } from "react";
import { membersData } from "../../data/member";
import type { Member } from "../../data/member";
import MemberTable from "./Member";
import MemberForm from "./MemberForm";
import ConfirmDialog from "./ConfirmDialog";

export default function Members() {
  /* Members list (state owner) */
  const [members, setMembers] = useState<Member[]>(membersData);

  /* Modal control */
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<Member | null>(null);

  /*  ADD MEMBER */
  function openAddForm() {
    setSelectedMember(null);
    setIsFormOpen(true);
  }

  /*  EDIT MEMBER */
  function openEditForm(member: Member) {
    setSelectedMember(member);
    setIsFormOpen(true);
  }

  /*  CLOSE MODAL */
  function closeForm() {
    setIsFormOpen(false);
    setSelectedMember(null);
  }

  //   Open Delete Confirmation
  function openDeleteDialog(member: Member) {
    setMemberToDelete(member);
    setIsDeleteOpen(true);
  }

  //   Cancel Delete
  function cancelDelete() {
    setMemberToDelete(null);
    setIsDeleteOpen(false);
  }

  // Confirm Delete
  function confirmDelete() {
    if (!memberToDelete) return;

    setMembers((prev) => prev.filter((m) => m.id !== memberToDelete.id));

    cancelDelete();
  }

  /*  SUBMIT (ADD or EDIT) */
  function submitHandler(member: Member) {
    setMembers((prev) => {
      const exists = prev.find((m) => m.id === member.id);

      if (exists) {
        // EDIT
        return prev.map((m) => (m.id === member.id ? member : m));
      }

      // ADD
      return [...prev, member];
    });
  }

  const totalInvestment = members.reduce(
    (sum, member) => sum + member.investment,
    0
  );

  return (
    <>
      {/* Header Card */}
      <div className="card">
        {/* <h2>Members</h2> */}

        <p style={{ fontSize: "18px", fontWeight: 600 }}>
          Total Investment: ₹ {totalInvestment.toLocaleString()}
        </p>

        <button className="primary-btn" onClick={openAddForm}>
          Add Member
        </button>
      </div>

      {/* Members Table */}
      <MemberTable
        members={members}
        onEdit={openEditForm}
        onDelete={openDeleteDialog}
      />

      {/* Add/Edit Modal */}
      <MemberForm
        isOpen={isFormOpen}
        initialData={selectedMember}
        members={members}
        onClose={closeForm}
        onSubmit={submitHandler}
      />

      <ConfirmDialog
        isOpen={isDeleteOpen}
        message={`Do you really want to delete "${memberToDelete?.name}"?`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </>
  );
}
