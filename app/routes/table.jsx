import  './abc.css'
const Table = () => {
  const data = [
    { id: 1, name: 'John Doe', age: 28 },
    { id: 2, name: 'Jane Smith', age: 34 },
    { id: 3, name: 'Sam Green', age: 23 },
  ];

  return (
    <table className="simple-table" style={{ backgroundColor: '#a2a2f2' }}>
      <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
      </tr>
      </thead>
      <tbody>
      {data.map((row) => (
        <tr key={row.id}>
          <td>{row.id}</td>
          <td>{row.name}</td>
          <td>{row.age}</td>
        </tr>
      ))}
      </tbody>
    </table>
  );
};

export default Table;
