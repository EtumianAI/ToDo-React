import AddTasksForm from "./AddTasksForm"
import SearchTasksForm from "./SearchTasksForm"
import ToDoInfo from "./ToDoInfo"
import ToDoList from "./ToDoList"

const ToDo = () => {
    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTasksForm />
            <SearchTasksForm />
            <ToDoInfo />
            <ToDoList />
        </div>
    )
}

export default ToDo