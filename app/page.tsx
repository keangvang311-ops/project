// 'use client';
// import { useEffect, useState } from 'react';

// export default function Home() {
//   const [users, setUsers] = useState<any[]>([]);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');

//   useEffect(() => {
//     fetch('http://localhost:4000/users')
//       .then((res) => res.json())
//       .then((data) => setUsers(data));
//   }, []);

//   const handleAddUser = async () => {
//     if (!name || !email) {
//       alert('Name and email required');
//       return;
//     }

//     const res = await fetch('http://localhost:4000/users', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name, email }),
//     });

//     if (!res.ok) return;

//     const newUser = await res.json();
//     setUsers((prev) => [...prev, newUser]);
//     setName('');
//     setEmail('');
//   };

//   return (
//     <main className="p-4">
//       <h1 className="text-xl font-bold mb-4">User List</h1>

//       <ul className="mb-4">
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name} - {user.email}
//           </li>
//         ))}
//       </ul>

//       <div className="flex gap-2">
//         <input
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Name"
//           className="border px-2 py-1"
//         />
//         <input
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Email"
//           className="border px-2 py-1"
//         />
//         <button
//           onClick={handleAddUser}
//           className="bg-blue-500 text-white px-4 py-1 rounded"
//         >
//           Add User
//         </button>
//       </div>
//     </main>
//   );
// }



'use client';
import { useEffect, useState } from 'react';
export default function Page() {
  const [users, setUsers] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);
  const API = 'http://localhost:4000/users';

  const fetchUsers = async () => {
    const res = await fetch(API);
    
    const data = await res.json();
    setUsers(data);
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const handleSubmit = async () => {
    if (!name || !email) return alert('Please enter name and email');
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API}/${editingId}` : API;

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });
    setName('');
    setEmail('');
    setEditingId(null);
    fetchUsers();
  };
  const handleDelete = async (id: any) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchUsers();
  };
  const handleEdit = (user: any) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };
  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <div className="mb-6 space-y-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full border p-2"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border p-2"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editingId ? 'Update User' : 'Add User'}
        </button>
      </div>

      <ul className="space-y-2">
        {users.map((user) => (

          <li key={user.id} className="flex justify-between items-center border p-
3">

            <span>{user.name} - {user.email}</span>
            <div className="space-x-2">

              <button onClick={() => handleEdit(user)} className="text-blue-
600">Edit</button>

              <button onClick={() => handleDelete(user.id)} className="text-red-
600">Delete</button>

            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}