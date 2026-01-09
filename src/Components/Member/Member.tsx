import type { Member } from "../../data/member";
import "./member.css";

type Props = {
  members: Member[];
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
};

export default function MemberTable({ members, onEdit, onDelete }: Props) {
  return (
    <div className="card">
      <h2>Members</h2>

      <table className="members-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Mobile No</th>
            <th>Investment (₹)</th>
          </tr>
        </thead>

        <tbody>
          {members.map((member, index) => (
            <tr key={member.id}>
              <td>{index + 1}</td>
              <td>{member.name}</td>
              <td>{member.mobile}</td>
              <td>{member.investment.toLocaleString()}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="action-btn edit"
                    onClick={() => onEdit(member)}
                  >
                    Edit
                  </button>

                  <button
                    className="action-btn delete"
                    onClick={() => onDelete(member)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
