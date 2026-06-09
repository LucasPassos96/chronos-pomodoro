import { PlayCircleIcon } from "lucide-react";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import { Cycles } from "../Cycles";
import { useRef } from "react";
import type { TaskModel } from "../../models/TaskModel";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";

export function MainForm() {

  // dessa forma, toda vez que digito algo no input, a tela renderiza novamente
  // nao eh um problema para uma tela com poucos inputs, mas isso pode ser mudado com o useRef
  // const [taskName, setTaskName] = useState('');

  const taskNameInput = useRef<HTMLInputElement>(null);
  const { setState } = useTaskContext();

  function handleCreateNewTask(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if(taskNameInput.current === null) return;

    const taskName = taskNameInput.current.value.trim();
    if(!taskName) {
      alert('Digite o nome da tarefa!');
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startDate: Date.now(),
      completeDate: null,
      interruptDate: null,
      duration: 1,
      type: 'workTime'
    }

    const secondsRemaining = newTask.duration * 60;

    setState(prevState => {
      return {
        ...prevState,
        config: {...prevState.config}, //esse objeto nao esta sendo mudado no novo state, nao precisaria estar aqui pq ja vem no prevState de cima, mas pode colocar so pra ver todas variaveis do estado
        activeTask: newTask,
        currentCycle: 1,  //conferir
        secondsRemaining: secondsRemaining, //conferir
        formattedSecondsRemaining: '00:00', //conferir
        tasks: [...prevState.tasks, newTask]
      }
    })
  }

  return (
    <form onSubmit={handleCreateNewTask} className="form" action="">
      <div className="formRow">
        <DefaultInput
          id="task"
          type="text"
          labelText="Task"
          placeholder="Digite algo"
          // value={taskName}
          // onChange={e => setTaskName(e.target.value)}
          ref={taskNameInput}
        />
      </div>

      <div className="formRow">
        <p>
          Próximo intervalo será de 25 minutos
        </p>
      </div>

      <div className="formRow">
        <Cycles />
      </div>

      <div className="formRow">
        <DefaultButton icon={<PlayCircleIcon size={32} />} />
      </div>
    </form>
  );
}
