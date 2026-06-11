export function getNextCycle(currentCycle: number) {
    return currentCycle === 0 || currentCycle === 8 ? 1 : currentCycle + 1;
}




/* 
0 -> retorna 1
1 -> retorna 2
2 -> retorna 3 ...

8 -> precisa voltar pra 1
*/