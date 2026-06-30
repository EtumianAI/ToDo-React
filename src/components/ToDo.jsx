import AddTasksForm from "./AddTasksForm"
import SearchTasksForm from "./SearchTasksForm"
import ToDoInfo from "./ToDoInfo"
import ToDoList from "./ToDoList"

const ToDo = () => {
    const tasks = [
        { id: 'task-1', title: 'Купить молоко', isDone: true },
        { id: 'task-2', title: 'Купить хлеб', isDone: true },
        { id: 'task-3', title: 'Покататься на велосипеде', isDone: false },
    ]

    const deleteAllTasks = () => {
        console.log("Удалить задачи")
    }

    const deleteTasks = (taskId) => {
        console.log(`Удаляем задачу с id: ${taskId}`)
    }

    const toggleTaskComplete = (taskId, isDone) => {
        console.log(`Задача ${taskId} ${isDone? 'выполнена': 'не выполнена'}`);
    }

    const filterTasks = (query) => {
        console.log(`Поиск: ${query}`)
    }

    const addTask = () => {
        console.log(`Задача добавлена`)
    }
    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTasksForm addTask={addTask}/>
            <SearchTasksForm onSearchInput={filterTasks}/>
            <ToDoInfo
                total={tasks.length}
                done={tasks.filter(({ isDone }) => isDone).length}
                onDeleteAllButtonClick={deleteAllTasks}
            />
            <ToDoList
                tasks={tasks}
                onDeleteAllButtonClick={deleteTasks}
                onTaskCompleteChange={toggleTaskComplete}
            />
        </div>
    )
}

export default ToDo