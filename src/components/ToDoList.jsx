import ToDoItem from "./ToDoItem.jsx"

const ToDoList = (props) => {
    const {
        tasks = [],
        onDeleteAllButtonClick,
        onTaskCompleteChange,
    } = props

    const hasTasks = true;

    if (!hasTasks) {
        return <div className="todo__empty-message"></div>
    }
    return (
        <ul className="todo__list">
            {tasks.map((task) => (
                <ToDoItem
                    className="todo__item"
                    key={task.id}
                    onDeleteAllButtonClick={onDeleteAllButtonClick}
                    onTaskCompleteChange={onTaskCompleteChange}
                    id={task.id}
                    title={task.title}
                    isDone={task.isDone}
                />
            ))}
            <ToDoItem
                className="todo__item"
                title="Купить творог"
                isDone={false}
            />
        </ul>
    )
}

export default ToDoList