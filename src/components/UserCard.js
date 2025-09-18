import React from 'react';

const UserCard = ({ user, onEdit, onDelete, onLike, liked }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <div className="card mb-4 w-100 shadow-sm">
      <img
        src={avatarUrl}
        className="card-img-top"
        alt={user.username}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>

        <p className="mb-1">
          <i className="fa-solid fa-envelope me-2"></i>
          {user.email}
        </p>
        <p className="mb-1">
          <i className="fa-solid fa-phone me-2"></i>
          {user.phone}
        </p>
        <p className="mb-3">
          <i className="fa-solid fa-globe me-2"></i>
          <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
            {`http://${user.website}`}
          </a>
        </p>

        {/* Bottom action icons */}
        <div className="d-flex justify-content-around fs-4 mt-3">
          {/* Heart */}
          <i
            className={liked ? "fa-solid fa-heart text-danger" : "fa-regular fa-heart text-danger"}
            style={{ cursor: 'pointer' }}
            onClick={() => onLike(user.id)}
          ></i>

          {/* Edit */}
          <i
            className="fa-solid fa-pen-to-square text-primary"
            style={{ cursor: 'pointer' }}
            onClick={() => onEdit(user)}
          ></i>

          {/* Delete */}
          <i
            className="fa-solid fa-trash text-secondary"
            style={{ cursor: 'pointer' }}
            onClick={() => onDelete(user.id)}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
