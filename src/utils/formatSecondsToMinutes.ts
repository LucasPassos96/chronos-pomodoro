export function formatSecondsToMinutes(seconds: number) {
    const minutesLeft = String(Math.floor( seconds / 60 )).padStart(2, '0');

    // buscar o resto da divisao - os segundos
    const secondsLeft = String(Math.floor( seconds % 60 )).padStart(2, '0');

    return `${minutesLeft}:${secondsLeft}`;
}