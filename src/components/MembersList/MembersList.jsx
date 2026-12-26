import { useState, useEffect } from "react";
import myApi from "../../api/apiHandler";
import OneFamilyMember from "../OneFamilyMember/OneFamilyMember";
import "./MembersList.css";

const MembersList = ({ family, isAdmin, setFamily }) => {
  const [members, setMembers] = useState(null);

  const fetchMembers = async () => {
    try {
      const response = await myApi.get(`api/families/${family._id}/members`);
      setMembers(response.data);
    } catch (error) {
      console.error("Failed to fetch family members:", error);
    }
  };

  useEffect(() => {
    fetchMembers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [family]);

  const handleRemoveMember = async (removedUserId) => {
    try {
      const response = await myApi.put(
        `api/families/${family._id}/members/remove`,
        {
          removedUserId,
        }
      );
      // updating the family refetches the members list
      setFamily(response.data);
    } catch (error) {
      console.error("Failed to remove family member:", error);
    }
  };

  if (!members) {
    return <p>Loading...</p>;
  }
  return (
    <section className="page-section">
      <h3>Family Members</h3>
      <ul className="members-list">
        {members.map((member) => (
          <OneFamilyMember
            key={member._id}
            member={member}
            canBeRemoved={isAdmin && member._id !== family.creatorId}
            handleRemoveMember={handleRemoveMember}
          />
        ))}
      </ul>
    </section>
  );
};

export default MembersList;
