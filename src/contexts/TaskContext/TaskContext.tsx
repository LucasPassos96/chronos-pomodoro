import { createContext } from "react";
import type { TaskStateModel } from "../../models/TaskStateModel";
import { initialTaskState } from "./initialTaskState";

type TaskContextProps = {
    state: TaskStateModel;
    setState: React.Dispatch<React.SetStateAction<TaskStateModel>>;
}

const initialContextValue = {
    //so e utilizado se nao for utilizado via Provider - o estado inicial
    state: initialTaskState,
    setState: () => {},
}


export const TaskContext = createContext<TaskContextProps>(initialContextValue);