import { PlayCircleIcon } from "lucide-react";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import { Cycles } from "../Cycles";

export function MainForm() {

  return (
    <form className="form" action="">
      <div className="formRow">
        <DefaultInput
          id="task"
          type="text"
          labelText="Task"
          placeholder="Digite algo"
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
