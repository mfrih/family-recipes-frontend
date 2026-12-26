import "./OneFamilyMember.css";

function OneFamilyMember({ member, canBeRemoved, handleRemoveMember }) {
  return (
    <div className="OneFamilyMember">
      <p>{member.username}</p>
      {canBeRemoved && (
        <button onClick={() => handleRemoveMember(member._id)}>Delete</button>
      )}
    </div>
  );
}

export default OneFamilyMember;
