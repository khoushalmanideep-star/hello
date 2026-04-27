import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  function addTask() {
    if (task !== "") {
      setList([...list, { text: task, done: false }]);
      setTask("");
    }
  }

  function deleteTask(index) {
    const newList = list.filter((item, i) => i != index);
    setList(newList);
  }

  function markComplete(index) {
    const newList = [...list];
    newList[index].done = !newList[index].done;
    setList(newList);
  }

  return (
    <div>
      <h2>TODO Application</h2>
      <input
        type="text"
        value={task}
        placeholder="Enter the task"
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {list.map((item, index) => (
          <li
            key={index}
            style={{
              textDecoration: item.done ? "line-through" : "none",
              color: item.done ? "green" : "black"
            }}>
            {item.text}
            <button onClick={() => markComplete(index)}>
              {item.done ? "Undo" : "Complete"}
            </button>
            <button onClick={() => deleteTask(index)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}