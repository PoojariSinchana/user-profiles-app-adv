import React, { useEffect, useState } from 'react';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';

function App() {
  const [users, setUsers] = useState([]);
  const [likedUsers, setLikedUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const handleLike = (id) => {
    setLikedUsers(prev =>
      prev.includes(id) ? prev.filter(u => u !== id) : [...prev, id]
    );
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
    setLikedUsers(prev => prev.filter(u => u !== id));
  };

  const handleSave = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setModalVisible(false);
    setEditingUser(null);
  };

  const handleCancel = () => {
    setModalVisible(false);
    setEditingUser(null);
  };

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">User Profiles</h1>
      <div className="row">
        {users.map(user => (
          <div key={user.id} className="col-12 col-sm-6 col-md-3 mb-4">
            <UserCard
              user={user}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onLike={handleLike}
              liked={likedUsers.includes(user.id)}
            />
          </div>
        ))}
      </div>

      {editingUser && (
        <EditUserModal
          visible={modalVisible}
          user={editingUser}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default App;
