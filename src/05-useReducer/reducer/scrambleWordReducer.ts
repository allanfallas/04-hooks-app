export interface ScrambeWordState {
    words: string[];
    currentWord: string;
    scrambledWord: string;
    guess: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    totalWords: number;
}

export const GAME_WORDS = [
    'REACT',
    'JAVASCRIPT',
    'TYPESCRIPT',
    'HTML',
    'ANGULAR',
    'SOLID',
    'NODE',
    'VUEJS',
    'SVELTE',
    'EXPRESS',
    'MONGODB',
    'POSTGRES',
    'DOCKER',
    'KUBERNETES',
    'WEBPACK',
    'VITE',
    'TAILWIND',
];

// Esta función mezcla el arreglo para que siempre sea aleatorio
export const shuffleArray = (array: string[]) => {
    // Se copia el arreglo para no mutar GAME_WORDS
    return [...array].sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
export const scrambleWord = (word: string = '') => {
    return word
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
};

// Estado inicial: se llama cada vez que empieza una partida nueva
export const getInitialState = (): ScrambeWordState => {
    const shuffledWords = shuffleArray(GAME_WORDS);

    return {
        words: shuffledWords,
        currentWord: shuffledWords[0],
        scrambledWord: scrambleWord(shuffledWords[0]),
        guess: '',
        points: 0,
        errorCounter: 0,
        maxAllowErrors: 3,
        skipCounter: 0,
        maxSkips: 3,
        isGameOver: false,
        totalWords: shuffledWords.length,
    };
};

export type ScrambreWordAction =
    | { type: 'SET_GUESS'; payload: string }   // el usuario escribe en el input
    | { type: 'CHECK_ANSWER' }                 // enviar la adivinanza
    | { type: 'SKIP_WORD' }                    // saltar la palabra actual
    | { type: 'START_NEW_GAME'; payload: ScrambeWordState }; // reiniciar con un estado nuevo

export const ScrambleWordReducer = (state: ScrambeWordState, action: ScrambreWordAction): ScrambeWordState => {
    switch (action.type) {
        case 'SET_GUESS':
            return {
                ...state,
                guess: action.payload.trim().toUpperCase()
            };
        case 'CHECK_ANSWER': {
            if (state.guess === state.currentWord) {
                const newWords = state.words.slice(1);

                return {
                    ...state,
                    words: newWords,
                    points: state.points + 1,
                    guess: '',
                    currentWord: newWords[0],
                    scrambledWord: scrambleWord(newWords[0])
                }
            }

            return {
                ...state,
                guess: '',
                errorCounter: state.errorCounter + 1,
                isGameOver: state.errorCounter + 1 >= state.maxAllowErrors
            }
        }

        case 'SKIP_WORD': {
            if (state.skipCounter >= state.maxSkips) return state;
            const updatedWords = state.words.slice(1);
            return {
                ...state,
                skipCounter: state.skipCounter + 1,
                words: updatedWords,
                currentWord: updatedWords[0],
                scrambledWord: scrambleWord(updatedWords[0]),
                guess: ''
            }
        }
        case 'START_NEW_GAME': {
            return action.payload;
        }
        default:
            return state;

    }
}
