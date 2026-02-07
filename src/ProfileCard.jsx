function ProfileCard({ name, role, status }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Role: {role}</p>
      <p>
        Status:{" "}
        <span className={status === "Online" ? "online" : "offline"}>
          {status}
        </span>
      </p>
    </div>
  );
}

export default ProfileCard;
