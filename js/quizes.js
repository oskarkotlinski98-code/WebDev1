 const quizzes = [
  {
    id: "famous-video-games",
    title: "Famous Video Games",
    description:
      "Legendary video games from consoles and PCs. How many can you recognize?",
    questions: [
      {
        id: 1,
        QuestionPrompt: "This plumber has been saving Princess Peach since the 1980s.",
        QuestionAnswers: ["Sonic the Hedgehog", "Mario", "Luigi", "Crash Bandicoot"],
        correctAnswer: 1,
      },
      {
        id: 2,
        QuestionPrompt: "An open-world game where you steal cars and evade the police.",
        QuestionAnswers: ["Watch Dogs", "Saints Row", "Mafia", "Grand Theft Auto"],
        correctAnswer: 3,
      },
      {
        id: 3,
        QuestionPrompt: "A battle royale game famous for building structures.",
        QuestionAnswers: ["PUBG", "Apex Legends", "Fortnite", "Call of Duty: Warzone"],
        correctAnswer: 2,
      },
      {
        id: 4,
        QuestionPrompt: "This game features the hero Link rescuing Princess Zelda.",
        QuestionAnswers: [
          "Final Fantasy",
          "The Legend of Zelda",
          "Dragon Quest",
          "Skyrim",
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        QuestionPrompt: "A sandbox game where everything is made of blocks.",
        QuestionAnswers: ["Terraria", "Roblox", "Minecraft", "Lego Worlds"],
        correctAnswer: 2,
      },
      {
        id: 6,
        QuestionPrompt: "A first-person shooter series known for its Master Chief.",
        QuestionAnswers: ["Doom", "Halo", "Destiny", "Crysis"],
        correctAnswer: 1,
      },
      {
        id: 7,
        QuestionPrompt: "This horror game takes place in Raccoon City.",
        QuestionAnswers: [
          "Silent Hill",
          "Dead Space",
          "Resident Evil",
          "The Evil Within",
        ],
        correctAnswer: 2,
      },
      {
        id: 8,
        QuestionPrompt: "A role-playing game series featuring Chocobos and summons.",
        QuestionAnswers: ["Final Fantasy", "Monster Hunter", "Persona", "Dark Souls"],
        correctAnswer: 0,
      },
      {
        id: 9,
        QuestionPrompt: "A competitive game where two teams try to destroy each other's Nexus.",
        QuestionAnswers: ["Dota 2", "Smite", "League of Legends", "Heroes of the Storm"],
        correctAnswer: 2,
      },
      {
        id: 10,
        QuestionPrompt: "A life-simulation game where players control virtual people.",
        QuestionAnswers: ["Animal Crossing", "Stardew Valley", "The Sims", "Second Life"],
        correctAnswer: 2,
      },
      {
        id: 11,
        QuestionPrompt: "This stealth-action series stars the assassin Ezio Auditore.",
        QuestionAnswers: ["Hitman", "Assassin’s Creed", "Splinter Cell", "Thief"],
        correctAnswer: 1,
      },
      {
        id: 12,
        QuestionPrompt: "A racing game series known for blue shells and banana peels.",
        QuestionAnswers: ["Need for Speed", "Mario Kart", "Forza Horizon", "Gran Turismo"],
        correctAnswer: 1,
      },
      {
        id: 13,
        QuestionPrompt: "A survival game where you fight zombies and craft items in a post-apocalyptic world.",
        QuestionAnswers: ["Rust", "DayZ", "Left 4 Dead", "Project Zomboid"],
        correctAnswer: 1,
      },
      {
        id: 14,
        QuestionPrompt: "This game popularized the phrase 'Finish Him!'",
        QuestionAnswers: ["Street Fighter", "Tekken", "Mortal Kombat", "Killer Instinct"],
        correctAnswer: 2,
      },
      {
        id: 15,
        QuestionPrompt: "An action RPG series famous for its extreme difficulty and bonfires.",
        QuestionAnswers: ["Bloodborne", "Dark Souls", "Nioh", "Elden Ring"],
        correctAnswer: 1,
      },
    ],
  },



    {
    id: "mahjong-knowledge",
    title: "Mahjong Knowledge Quiz",
    description:
      "Test your knowledge of Mahjong rules, tiles, and terminology from this classic game.",
    questions: [
      {
        id: 1,
        QuestionPrompt: "How many tiles are there in a standard Mahjong set?",
        QuestionAnswers: ["108", "124", "136", "144"],
        correctAnswer: 2,
      },
      {
        id: 2,
        QuestionPrompt: "Which suit includes tiles numbered from 1 to 9 and looks like coins?",
        QuestionAnswers: ["Bamboo", "Characters", "Dots (Circles)", "Winds"],
        correctAnswer: 2,
      },
      {
        id: 3,
        QuestionPrompt: "What is a set of three identical tiles called?",
        QuestionAnswers: ["Chow", "Pung", "Kong", "Pair"],
        correctAnswer: 1,
      },
      {
        id: 4,
        QuestionPrompt: "What is a sequence of three consecutive tiles in the same suit called?",
        QuestionAnswers: ["Pair", "Pung", "Chow", "Kong"],
        correctAnswer: 2,
      },
      {
        id: 5,
        QuestionPrompt: "Which of these is NOT a suit in Mahjong?",
        QuestionAnswers: ["Bamboo", "Dots", "Characters", "Dragons"],
        correctAnswer: 3,
      },
      {
        id: 6,
        QuestionPrompt: "How many players typically play a game of Mahjong?",
        QuestionAnswers: ["2", "3", "4", "5"],
        correctAnswer: 2,
      },
      {
        id: 7,
        QuestionPrompt: "What is a set of four identical tiles called?",
        QuestionAnswers: ["Chow", "Pung", "Pair", "Kong"],
        correctAnswer: 3,
      },
      {
        id: 8,
        QuestionPrompt: "Which tiles represent directions?",
        QuestionAnswers: ["Dragons", "Seasons", "Winds", "Flowers"],
        correctAnswer: 2,
      },
      {
        id: 9,
        QuestionPrompt: "Which of these is NOT a Dragon tile?",
        QuestionAnswers: ["Red Dragon", "Green Dragon", "White Dragon", "Black Dragon"],
        correctAnswer: 3,
      },
      {
        id: 10,
        QuestionPrompt: "What do players build with tiles at the start of the game?",
        QuestionAnswers: ["The Wall", "The Tower", "The Deck", "The Stack"],
        correctAnswer: 0,
      },
      {
        id: 11,
        QuestionPrompt: "How many tiles does a player usually start with?",
        QuestionAnswers: ["12", "13", "14", "16"],
        correctAnswer: 1,
      },
      {
        id: 12,
        QuestionPrompt: "What is it called when a player wins by drawing the winning tile themselves?",
        QuestionAnswers: ["Ron", "Tsumo", "Kong", "Mahjong"],
        correctAnswer: 1,
      },
      {
        id: 13,
        QuestionPrompt: "Which tiles are often optional and used mainly for bonus points?",
        QuestionAnswers: ["Winds", "Dragons", "Flowers and Seasons", "Characters"],
        correctAnswer: 2,
      },
      {
        id: 14,
        QuestionPrompt: "What is the pair in a winning hand commonly called?",
        QuestionAnswers: ["Eyes", "Head", "Core", "Base"],
        correctAnswer: 1,
      },
      {
        id: 15,
        QuestionPrompt: "What do players usually say to declare a winning hand?",
        QuestionAnswers: ["Checkmate", "Mahjong", "Ron", "Victory"],
        correctAnswer: 1,
      },
    ],
  },
];

const saveQuizToLocalStorage = ()=>{
    localStorage.setItem("quizes", JSON.stringify(quizzes));
}

const getQuizzesFromLocalStorage = ()=>{
    const listOfQuizes = localStorage.getItem("quizes")
    return JSON.parse(listOfQuizes);
}

const InitializeQuizStorage =()=>{
    const listOfQuizes = localStorage.getItem("quizes");
    if(listOfQuizes== null){
        saveQuizToLocalStorage(quizzes);
    }
}

export {
    getQuizzesFromLocalStorage,InitializeQuizStorage,
    
}