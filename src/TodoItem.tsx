import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number;
  text:string;
  priority: Priority;
}

// le props c'est un argument qu'on passe à chaque fois à notre composant pour afficher un todo spécifique
type props = {
    todo : Todo
    onDelete: () => void
    isSelected : boolean
    onToggleSelect: (id:number) => void
}
const TodoItem = ({todo, onDelete, isSelected, onToggleSelect} : props) => {
    return(
            <li className="p-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <input type="checkbox" 
                        className="checkbox checkbox-primary checkbox-sm" 
                        checked = {isSelected}
                        onChange={()=> onToggleSelect(todo.id)}
                        />
                        <span className="text-md font-bold">
                            <span>{todo.text}</span>
                        </span>
                        <span
                        className={`badge badge-sm badge-soft ${todo.priority === "Urgente" ?
                            "badge-error" : todo.priority === "Moyenne" ?
                            "badge-warning" 
                            : "badge-success"
                        }`}
                        >
                            {todo.priority}
                        </span>

                    </div>
                    <button
                        className="btn btn-sm btn-error btn-soft"
                        onClick={onDelete}
                    >
                        {/* icône importée de lucid react */}
                        <Trash className="w-4 h-4" /> 
                    </button>
                </div>
            </li>
    )
}

export default TodoItem
