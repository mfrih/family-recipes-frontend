import "./OneFamilyMember.css";

function OneFamilyMember({ member, canBeRemoved, handleRemoveMember }) {
  return (
    <li className="OneFamilyMember">
      <span>{member.username}</span>
      {canBeRemoved && (
        <button
          className="btn-text"
          onClick={() => handleRemoveMember(member._id)}
          aria-label={`Delete ${member.username} from the family`}
        >
          Delete
        </button>
      )}
    </li>
  );
}

export default OneFamilyMember;
