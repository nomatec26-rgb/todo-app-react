function TaskInput({ task, setTask, addTask }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Adicionar
      </button>
    </div>
  )
}

export default TaskInput