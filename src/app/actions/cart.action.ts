import { Action } from "@ngrx/store"

export enum ActionType {
    Add = 'ADD',
    Remove = 'REM',
    Clear = 'CLE'
}

export const Add = (product: any) => {
    return <Action>{ type: ActionType.Add, payload: product };
}

export const Remove = (product: any) => {
    return <Action>{ type: ActionType.Remove, payload: product };
}

export const Clear = () => {
    return <Action>{ type: ActionType.Clear, payload: null };
}