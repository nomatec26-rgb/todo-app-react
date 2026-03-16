import TaskItem from "./TaskItem"

function TaskList({ tasks, toggleTask, removeTask }) {
  return (
    <ul>
      {tasks.map((item, index) => (
        <TaskItem
          key={index}
          item={item}
          index={index}
          toggleTask={toggleTask}
          removeTask={removeTask}
        />
      ))}
    </ul>
  )
}

export default TaskList