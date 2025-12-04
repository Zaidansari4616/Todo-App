import { useState } from "react";
import "./App.css";
import { ListGroup } from "react-bootstrap";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    const updateList = [...list, task];
    setList(updateList);
    console.log(updateList);
    setTask("");
  };

  const editTask = (index) => {
    const update = prompt("Edit Task",list[index])
    if(update && update.trim()){
      const updateList = [...list];
      updateList[index] = update;
      setList(updateList);
      console.log("Edited", updateList);
    }
  };

  const deleteTask = (index) => {
    confirm("Are you sure?")
    const updateList = list.filter((_,i) => i!==index);
    setList(updateList);
  };

  return (
    <>
      <h1>To-Do App</h1>
      <div className="App">
        <form>
          <input
            type="text"
            value={task}
            onChange={(e) => {
              setTask(e.target.value);
            }}
            placeholder="Enter your task"
          />
          <button onClick={handleSubmit}>Add</button>
        </form>
      </div>

      <table className="todoTable">
  <thead>
    <tr>
      <th>Sr.No</th>
      <th>Task</th>
    </tr>
  </thead>

  <tbody>
    {list.map((t, index) => (
      <tr key={index}>
        <td>{index + 1.}</td>
        <td>{t}</td>
        <td style={{border:"none"}}>
          <button className="btnEdit" onClick={() => editTask(index)}>
            Edit
          </button>
        </td>
        <td style={{border:"none"}}>
          <button className="btnDelete" onClick={() => deleteTask(index)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </>
  );
}

export default App;
