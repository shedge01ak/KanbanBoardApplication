import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState({
    todo: [
      { id: 1, title: 'Task 1', description: 'Description for Task 1' },
      { id: 2, title: 'Task 2', description: 'Description for Task 2' }
    ],
    inprogress: [
      { id: 3, title: 'Task 3', description: 'Description for Task 3' },
      { id: 4, title: 'Task 4', description: 'Description for Task 4' },
    ],
    recentlycompleted: [
      
      { id: 5, title: 'Task 5', description: 'Description for Task 5' },
      { id: 6, title: 'Task 6', description: 'Description for Task 6' },
    ],
    reviews: [
      { id: 7, title: 'Task 7', description: 'Description for Task 7' },
      { id: 8, title: 'Task 8', description: 'Description for Task 8' },
    ],
    done: [
      { id: 9, title: 'Task 9', description: 'Description for Task 9' },
      { id: 10, title: 'Task 10', description: 'Description for Task 10' },
    ],
    completesoon: [
      { id: 11, title: 'Task 11', description: 'Description for Task 11' },
      { id: 12, title: 'Task 12', description: 'Description for Task 12' },
    ]
  });

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) return;

    const sourceTasks = tasks[source.droppableId];
    const destinationTasks = tasks[destination.droppableId];
    const task = sourceTasks.find(task => task.id.toString() === draggableId);
    const taskIndex = sourceTasks.findIndex(task => task.id.toString() === draggableId);
    if (source.droppableId === destination.droppableId) {
      const newTasks = JSON.parse(JSON.stringify(sourceTasks));
      newTasks.splice(taskIndex, 1);
      newTasks.splice(destination.index, 0, task);

      setTasks({ ...tasks, [source.droppableId]: newTasks });
    } else {
      const newSourceTasks = JSON.parse(JSON.stringify(sourceTasks));
      newSourceTasks.splice(taskIndex, 1);

      const newDestinationTasks = JSON.parse(JSON.stringify(destinationTasks));
      newDestinationTasks.splice(destination.index, 0, task);

      setTasks({
        ...tasks,
        [source.droppableId]: newSourceTasks,
        [destination.droppableId]: newDestinationTasks
      });
    }
  };

  return (
    <div className="App">
      <h1>Kanban Board</h1>
      <div className="board">
        {Object.keys(tasks).map(stage => (
          <div key={stage} className="stage">
            <h2>{stage}</h2>
            <div
              className="tasks"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const draggableId = e.dataTransfer.getData('draggableId');
                const source = e.dataTransfer.getData('source');
                const result = {
                  destination: { droppableId: stage, index: 0 },
                  source: { droppableId: source, index: 0 },
                  draggableId: draggableId
                };
                handleDragEnd(result);
              }}
            >
              {tasks[stage].map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('draggableId', task.id.toString());
                    e.dataTransfer.setData('source', stage);
                  }}
                  className="task"
                >
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

