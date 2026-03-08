/**
 * Convierte segundos a formato mm:ss
 */
export const formatTime = (seconds: number): string => {
   const mins = Math.floor(seconds / 60);
   const secs = seconds % 60;
   return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Convierte formato mm:ss a segundos
 */
export const parseTime = (timeString: string): number => {
   const [mins, secs] = timeString.split(':').map(Number);
   return (mins || 0) * 60 + (secs || 0);
};

/**
 * Calcula la duración total de la rutina
 */
export const calculateTotalDuration = (
   preparation: number,
   roundDuration: number,
   restDuration: number,
   numberOfRounds: number,
   restAfterLastRound: boolean
): number => {
   let total = preparation;
   total += roundDuration * numberOfRounds;

   if (restAfterLastRound) {
      total += restDuration * numberOfRounds;
   } else {
      total += restDuration * (numberOfRounds - 1);
   }

   return total;
};

/**
 * Genera un ID único
 */
export const generateId = (): string => {
   return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
