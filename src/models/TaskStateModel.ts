import type { TaskModel } from "./TaskModel"

export type TaskStateModel = {
    tasks: TaskModel[]; //necessario em: Historico, Formulario
    secondsRemaining: number;   // necessario em: CountDown, Historico, MainForm, Botao de play
    formattedSecondsRemaining: string; // necessario em: CountDown, Titulo
    activeTask: TaskModel | null; // necessario em: CountDown, Historico, MainForm, Botao de play
    currentCycle: number; //1 a 8 - ciclos do pomodoro - necessario em Home
    config: {
        workTime: number;
        shortBreakTime: number;
        longBreakTime: number;
    };
}




// Os comentarios de necessidade servem pra mostrar que é um estado necessario em diferentes lugares da aplicacao
// é bom que o estado esteja em um componente que consiga passar para os componentes filhos