function TaskItem({ item, index, toggleTask, removeTask }) {
  return (
    <li
      onClick={() => toggleTask(index)}
      style={{
        textDecoration: item.completed ? "line-through" : "none",
        cursor: "pointer"
      }}
    >
      {item.text}

      <button
        onClick={(e) => {
          e.stopPropagation()
          removeTask(index)
        }}
      >
        ❌
      </button>
    </li>
  )
}

export default TaskItem