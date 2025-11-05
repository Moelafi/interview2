import { useMemo, useState, type ChangeEvent } from 'react'
import { useToDosFilters } from "./useToDosFilters";
import { useToDosState } from './useToDosState';
import { type ToDoItem } from './types';
import './App.css'

interface ToDoCardProps extends ToDoItem {
  deleteToDo: (id: string) => void;
  changeState: (id: string, newState: boolean) => void
}


function ToDoItem({ id, title, deleteToDo, changeState, status }: ToDoCardProps) {

  function handleItemStateChange(e: ChangeEvent<HTMLInputElement>) {
    const val = e.target.checked;
    changeState(id, val);
  }

  return <div className='item-card'>
    <input type='checkbox' checked={status === "done"} onChange={handleItemStateChange} />
    <p className='title'>{title}</p>
    <button className='kill-btn' onClick={() => deleteToDo(id)}>x <span className='visually-hidden'>delete to do {title}</span></button>
  </div>
}


function App() {
  const { deleteToDo, changeState, todos, handleChange, formState, addNewToDo } = useToDosState();
  const { filteredToDos, handleFilteringChange, filteringFormState } = useToDosFilters(todos);
  const [listDisplay, setListDisplay] = useState(false);

  function toggleListDisplay() {
    setListDisplay((prev) => !prev);
  }

  const listClass = useMemo(() => {
    let classes = "cards-list";
    if (listDisplay) classes = classes.concat(" ", "list")
    return classes;
  }, [listDisplay]);

  return (
    <>
      <main>
        <section>
          <div className='form-wrapper'>
            <label className='visually-hidden ' htmlFor='filter'>select a filter</label>
            <input
              id="filter"
              value={filteringFormState.textFilter || ""}
              onChange={handleFilteringChange}
              name='textFilter'
              className='flex-1'
              placeholder='Filter...'
            />
            <label className='visually-hidden ' htmlFor='status'>select a filter</label>
            <select id="status" name='statusFilter' onChange={handleFilteringChange}>
              <option value={""}>All</option>
              <option value={"active"}>active</option>
              <option value={"done"}>done</option>
            </select>
            <label><input type='checkbox' name='cards' checked={listDisplay} onChange={toggleListDisplay} /> Show as cards</label>
          </div>
          <div className='form-wrapper'>
            <label className='visually-hidden' htmlFor='item' >title for new item</label>
            <input
              id="item"
              name="itemName"
              className='flex-1'
              placeholder='New Item'
              onChange={handleChange}
              value={formState.itemName}
            />
            <button onClick={addNewToDo}>Add</button></div>
        </section>
        <section>
          <ul className={listClass}>
            {filteredToDos.map(({ id, title, status }) => {
              return (
                <li key={id} className='grid-item'>
                  <ToDoItem
                    id={id}
                    title={title}
                    status={status}
                    deleteToDo={deleteToDo}
                    changeState={changeState}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      </main>
    </>
  )
}

export default App
