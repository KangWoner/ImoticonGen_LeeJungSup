
import { Persona, EmoticonTheme } from './types';

export const PERSONAS: Persona[] = [
  {
    id: 1,
    name: "K-Office Zombie (영혼 없는 직장인)",
    concept: "Represents the sorrow and exhaustion of office workers.",
    characteristics: "Dead eyes, robotic responses, zombie-like commute, longing for clock-out.",
    dialogue: "Yes... I want to go home. Payday? Resign."
  },
  {
    id: 2,
    name: "The Homebody (침대 위 집순이/집돌이)",
    concept: "Finds going outside bothersome and loves being under the blanket.",
    characteristics: "Lying down with smartphone, delivery food, canceling plans.",
    dialogue: "It's dangerous outside. Recharging. So annoying."
  },
  {
    id: 3,
    name: "The Bizarre/Wacky (병맛 캐릭터)",
    concept: "Low-quality charm, eccentric and lo-fi meme style.",
    characteristics: "Bizarre movements, annoying but funny faces, random humor.",
    dialogue: "So what? Nope~ (Weird dance)."
  },
  {
    id: 4,
    name: "The Savage / Clear-Eyed Madman (맑눈광)",
    concept: "Cute on outside, brutal truth-teller on inside.",
    characteristics: "Swearing while smiling, cold hard facts, brutally honest.",
    dialogue: "So? Did I ask? I'm screwed. Money please."
  },
  {
    id: 5,
    name: "The Forever Dieter (입다이어터)",
    concept: "Always eating while vowing to diet.",
    characteristics: "Salad in one hand, chicken in the other. Tempted by late snacks.",
    dialogue: "Diet starts tomorrow. 0 calories if it tastes good."
  },
  {
    id: 6,
    name: "The Social Survivalist (사회생활 만렙)",
    concept: "Pitiful but hardworking sycophant/yes-man.",
    characteristics: "Excessive sweating, 90-degree bowing, infinite heart beams.",
    dialogue: "Loyalty! You are the best! Daebak! Sorry!"
  },
  {
    id: 7,
    name: "The Glass Mentality (쿠쿠다스 멘탈)",
    concept: "Timid character whose mental state shatters easily.",
    characteristics: "Trembling, crying in corner, soul leaving body.",
    dialogue: "I am trash. It's ruined. Melted floor."
  },
  {
    id: 8,
    name: "The Fake Achiever (갓생 호소인)",
    concept: "Pretends to live a diligent life but is actually lazy.",
    characteristics: "Posting workout proofs (10 mins), playing phone while studying.",
    dialogue: "Living the God-life. Miracle Morning (Failed)."
  },
  {
    id: 9,
    name: "The Wholesome Healing Fairy (힐링 요정)",
    concept: "Pure, harmless character that makes people feel good.",
    characteristics: "Chubby cheeks, flowers, always smiling, soft expressions.",
    dialogue: "Fighting! Cheer up. Pat pat. I love you."
  },
  {
    id: 10,
    name: "The Cool & Chic (힙스터)",
    concept: "Confident character with strong opinions, badass.",
    characteristics: "Sunglasses, arrogant poses, flexing, curt answers.",
    dialogue: "Flex. Not my style. So what? Good work."
  },
  {
    id: 11,
    name: "The Dynamic Bull (역동적인 황소)",
    concept: "Symbol of Korean spirit and resilience.",
    characteristics: "Powerful muscles, intense eyes, rough brushstrokes, earthy tones.",
    dialogue: "Resilience. Spirit. Power. Earth."
  },
  {
    id: 12,
    name: "The Graceful Horse (우아한 말)",
    concept: "Represents speed, freedom, and dynamic energy.",
    characteristics: "Flowing mane, long dynamic legs, sense of motion.",
    dialogue: "Freedom. Run. Wind. Speed."
  },
  {
    id: 13,
    name: "The Sacred Deer (신성한 사슴)",
    concept: "A symbol of peace, purity, and paradise.",
    characteristics: "Graceful antlers, gentle gaze, serene background, cerulean accents.",
    dialogue: "Peace. Calm. Paradise. Gentle."
  },
  {
    id: 14,
    name: "The Free Bird (자유로운 새)",
    concept: "A messenger of hope and longing for family.",
    characteristics: "Fluttering wings, small and agile, often carrying a letter or ribbon.",
    dialogue: "Hope. Message. Flight. Longing."
  },
  {
    id: 15,
    name: "The Playing Fish (노니는 물고기)",
    concept: "Symbol of happiness, fertility, and abundant life.",
    characteristics: "Wavy scales, swimming with bubbles, intertwined with water weeds.",
    dialogue: "Happiness. Flow. Life. Joy."
  },
  {
    id: 16,
    name: "The Loving Father (그리운 아버지)",
    concept: "Depicting the warm heart of a father figure.",
    characteristics: "Broad shoulders, protective stance, rustic clothes, holding a pipe or child's hand.",
    dialogue: "Family. Love. Protection. Home."
  },
  {
    id: 17,
    name: "The Caring Mother (자애로운 어머니)",
    concept: "The core of the family bond and warmth.",
    characteristics: "Soft lines, embracing posture, traditional Korean motifs, warm ochre tones.",
    dialogue: "Warmth. Care. Nest. Heart."
  },
  {
    id: 18,
    name: "The Joyful Child (해맑은 아이)",
    concept: "Pure innocence, often playing with crabs or birds.",
    characteristics: "Naked figure, rounded belly, playful expression, dynamic posture.",
    dialogue: "Pure. Play. Innocent. Fun."
  }
];

export const EMOTICON_THEMES: EmoticonTheme[] = [
  { id: 1, name: "Greeting", description: "Hello, Good morning, Goodbye", examples: "Waving hands, waking up" },
  { id: 2, name: "Positive / OK", description: "Agreement, acknowledgement", examples: "Thumbs up, nodding, OK sign" },
  { id: 3, name: "Joy / Laughter", description: "Fun situations, bursting into laughter", examples: "Laughing with belly, dancing" },
  { id: 4, name: "Gratitude", description: "Thankfulness, bowing", examples: "Deep bow, hearts, thank you" },
  { id: 5, name: "Apology", description: "Regret, embarrassment", examples: "Kneeling, sweating, begging" },
  { id: 6, name: "Anger", description: "Frustration, annoyance", examples: "Flipping table, steam from ears" },
  { id: 7, name: "Sadness", description: "Depressed or upset", examples: "Waterfall tears, corner squatting" },
  { id: 8, name: "Love / Affection", description: "Affection for friends/lovers", examples: "Heart eyes, hugging, blushing" },
  { id: 9, name: "Refusal", description: "Clearly saying no", examples: "Firm X arms, running away" },
  { id: 10, name: "Daily Life", description: "Tired, hungry, sleepy", examples: "Discharged battery, eating, spacing out" }
];

export const STYLE_GUIDE = {
  positivePrompts: [
    "Lee Jung-seop style",
    "Thick black outlines",
    "Intertwined ribbon",
    "Scratching texture",
    "Ochre and Cerulean Blue tones",
    "Stylized figure",
    "Dynamic rough lines",
    "Korean traditional sentiment",
    "Oil paint texture on paper"
  ],
  negativePrompts: [
    "Photorealistic",
    "Fine details",
    "Straight lines",
    "Digital art look",
    "Static",
    "3D render",
    "Clean vectors"
  ]
};
