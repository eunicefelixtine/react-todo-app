import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";



type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number;
  text:string;
  priority: Priority;
}

function App() {
  //un hook useState permet de gérer les changements d'état d'une variable dans un composant
  const [input, setInput] = useState<string>("") //Ici, on n'est pas obligé de préciser le type de valeur dans l'input
  const [priority, setPriority] = useState <Priority>("Moyenne")


  //le localstorage
  const savedTodos = localStorage.getItem("todos")
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : []
  const [todos, setTodos] = useState <Todo[]>(initialTodos)
  const  [filter, setFilter] = useState <Priority | "Tous">("Tous")


  useEffect(() => { //le use effect sert à mettre à jour automatiquement le todos, exécute un bout de code à cahque todo
    localStorage.setItem  ("todos" , JSON.stringify(todos))
  }, [todos])

  function addTodo(){
    if(input.trim() ==""){//trim sert à verifier qu'il y'ait pas du vide dans l'input
      return
  }

  const newTodo: Todo = {
    id: Date.now(),// pour recuperer la date de création
    text:input.trim(),
    priority: priority
  }

  const newTodos = [newTodo, ...todos] //le ...todos c'est une facon de citer tous les autres éléments de Todo
  setTodos(newTodos)
  setInput("")
  setPriority("Moyenne")
  console.log(newTodos)
}

//Pour le filtrage en fonction des priorités
  let filteredTodos: Todo[] = []

  if (filter === "Tous"){
    filteredTodos = todos
  }else{
    filteredTodos = todos.filter((todo) => todo.priority === filter)
  }

  const urgentCount = todos.filter((t) =>t.priority === "Urgente").length
  const mediumCount = todos.filter((t) =>t.priority === "Moyenne").length
  const lowCount = todos.filter((t) =>t.priority === "Basse").length
  const totalCount = todos.length

  //pour la suppression des tâches
  // function deleteTodo (id: number){
  //   const newTodo = todos.filter((todo) => todo.id !== id)
  //   setTodos(newTodos)
  // }
  function deleteTodo(id: number) {
  const newTodos = todos.filter((todo) => todo.id !== id)
  setTodos(newTodos)
}

  //collection: tableau qu'on crée qui contient des valeurs uniques, pour sélecwtionner les tâches déjà réallisées
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())


  function toggleSelectTodo(id : number){
    const newSelected = new Set(selectedTodos)
    if(newSelected.has(id)){
      newSelected.delete(id)
    } else{
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)
  }


  function finishSelected() {
    const newTodos = todos.filter((todo) =>{
      if(selectedTodos.has(todo.id)){
        return false
      }else{
        return true
      }
    })
    setTodos(newTodos)
    setSelectedTodos(new Set())
      
    }
  
  return(
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2x1">
      {/* formulaire */}
        <div className="flex gap-4"> 
        <input 
          type="text" 
          className="input w-full"
          placeholder="Ajouter une tâche..."
          value={input}
          onChange={(e) => setInput(e.target.value)} //pour pouvoir écrire dans l'input
        />
        <select 
          className="select w-full"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
        >
          <option value="Urgente">Urgente</option>
          <option value="Moyenne">Moyenne</option>
          <option value="Basse">Basse</option>


        </select>
        {/* la fonction addTodo sera exécutée après chaque click sur ce bouton */}
        <button onClick={addTodo} className="btn btn-primary">Ajouter</button> 
        </div>
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-4">
            <button
            className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Tous")}
            >
              Tous ({totalCount})
            </button>
            <button
            className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Urgente")}
            >
              Urgente ({urgentCount})
            </button>
            <button
            className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Moyenne")}
            >
              Moyenne ({mediumCount})
            </button>
            <button
            className={`btn btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
            onClick={() => setFilter("Basse")}
            >
              Basse ({lowCount})
            </button>
          </div>

          <button
          onClick={finishSelected} //pour supprimer toutes les tâches déjà finies
            className="btn btn-primary"
            disabled = {selectedTodos.size == 0}//pour que le bouton ne soit plus clicable si aucune tâche n'est sélectionnée
            >
              Finir la sélection ({selectedTodos.size})
            </button>

          </div>

          


          {filteredTodos.length > 0 ? (
            //divide-y permet d'avoir une sorte de tiret en bas de chaque todo pour les séparer
            <ul className="divide-y divide-primary/20"> 
              {filteredTodos.map((todo) =>( //map c'est pour parcourir individuellement chaque élément du tableau
                <li key = {todo.id}>
                  <TodoItem 
                  todo={todo}
                  isSelected = {selectedTodos.has(todo.id)} //has() c'est pour vérifier si un élément est contenu dans le tableau
                  onDelete={ ()=> deleteTodo (todo.id)}
                  onToggleSelect={toggleSelectTodo}
                  />
                </li>
              ))}

            </ul>

          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction strokeWidth={1} className="w-40 h-40 text-primary" />
                {/* //importé de lucid react */}
              </div>
              <p className="text-sm">Aucune tâche pour ce filtre</p>
            </div>
            
            
          )}

        </div>
      </div>
      
    </div>
      
  )
}

export default App
