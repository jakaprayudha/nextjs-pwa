const users = [
  { id: 1, name: "Jaka", role: "Developer" },
  { id: 2, name: "Budi", role: "Tester" },
  { id: 3, name: "Sita", role: "Product Manager" }
];

export default function Home() {
  return (
    <main className="p-6 space-y-6">

      {/* Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {users.map((u) => (
          <div key={u.id} className="p-4 bg-gray-100 rounded shadow">
            <h2 className="text-xl font-bold">{u.name}</h2>
            <p className="text-sm text-gray-600">{u.role}</p>
          </div>
        ))}
      </section>

      {/* Table */}
      <section>
        <h2 className="text-2xl font-bold mb-3">Employees</h2>
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="border p-2">{u.id}</td>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    </main>
  );
}