import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask } from "../features/tasks/taskSlice";

const TaskList = () => {
  const [taskText, setTaskText] = useState("");
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAdd = () => {
    if (taskText == "") {
      alert("Please enter task");
    } else {
      dispatch(
        addTask({
          id: Date.now(),
          text: taskText
        })
      );
      setTaskText("");
    }
  };

  return (
    <div className="task-box">
      <h2>Task Builder</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.text}
            <button onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
