import { SUIT_PATHS } from '@assets/pixel/suits';

const ASCENDING = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const DESCENDING = [...ASCENDING].reverse();

const PROJECT_SUITS = ['spade', 'heart', 'diamond', 'club'];
const EXPERIENCE_SUITS = ['spade', 'heart', 'club', 'diamond'];

// Projects count up from the Ace; experience counts down from the King (newest first).
export const projectCard = (index) => ({
    rank: ASCENDING[index % ASCENDING.length],
    suit: PROJECT_SUITS[index % PROJECT_SUITS.length]
});

export const experienceCard = (index) => ({
    rank: DESCENDING[index % DESCENDING.length],
    suit: EXPERIENCE_SUITS[index % EXPERIENCE_SUITS.length]
});

export const isRed = (suit) => suit === 'heart' || suit === 'diamond';

export const suitPath = (suit) => SUIT_PATHS[suit];
