import {useState} from 'react';
function TodoList(){
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  function handleInputChange(e){
    setNewTask(e.target.value);
  }
  function addTask(){
    if(newTask.trim() !== ''){
      setTasks([...tasks, newTask]);
      setNewTask('');
    }
  }
  function deleteTask(index){
    setTasks(tasks.filter((task,taskIndex)=> taskIndex !== index));
  }
  function handleKeyDown(e){
    if(e.key === 'Enter'){
      addTask();
    }
  }
  return(
    <div className="todo-list">
      <h1>To-Do List</h1>
      <div className='task-options'>
        <input 
        type="text" 
        placeholder='Task name'
        className='task-input'
        value={newTask}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        />
        <button 
        className="add-btn"
        onClick={addTask}
        >Add</button>
      </div>
      <div className="tasks-container">
        {
          tasks.map((task, index)=>{
            return(
              <div key={index} className="task-container">
                <p className='task-name'>{task}</p>
                <button 
                className="del-btn"
                onClick={()=> deleteTask(index)}
                >Delete</button>
              </div>
            );
          })
        }
      </div>
    </div>
  )
}
export default TodoList