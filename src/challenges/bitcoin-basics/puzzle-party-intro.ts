import { Challenge } from "@/types/challenge";

export const programmingPuzzlePartyIntro: Challenge = {
  metadata: {
    id: "puzzle-party-intro",
    title: "Programming Puzzle Party - Introduction",
    description: "Welcome to Programming Puzzle Party: Your Bitcoin and Lightning Network adventure begins here",
    difficulty: "beginner",
    category: "bitcoin-basics",
    estimatedTime: 15,
    points: 100,
    chapterNumber: 1,
    order: 1,
    type: "github",
    github: {
      templateRepository: "kleysc/programming-puzzle-party",
      assignmentSlug: "wkJqDNHy",
    },
  },
  story: {
    chapterTitle: "Welcome to Programming Puzzle Party",
    introduction: `Welcome to the Programming Puzzle Party! 🎉

You're about to embark on an exciting adventure full of Bitcoin and Lightning Network programming challenges. This is not an ordinary program - it's a party where each puzzle solved brings you closer to mastering the Bitcoin ecosystem.`,
    context: `The Programming Puzzle Party is designed to take you from fundamentals to advanced concepts through interactive and fun challenges.

At this party you'll find three great puzzles waiting for you:

• **Satoshi's Sudoku** - Where numbers and hashes mysteriously intertwine

• **Miner's Backpack** - Blockchain optimization awaits you

• **Lightning Routing** - Navigate through payment channel networks

Your mentor, Dr. Hash, has organized this party especially for developers like you who seek to conquer Bitcoin.`,
    objective: `Your mission in this introduction is to familiarize yourself with the Programming Puzzle Party repository and choose your first challenge.

Steps to follow:
1. Accept the GitHub Classroom assignment
2. Explore the repository and read the instructions
3. Choose one of the three available challenges
4. Start your Programming Puzzle Party adventure!`,
    conclusion: `Perfect! You've taken the first step in the Programming Puzzle Party.

You now have access to all challenges and are ready to begin your journey. Each puzzle you solve will give you points and bring you closer to becoming a Bitcoin development expert.

The party has just begun! 🚀`,
    narrator: "Dr. Hash - Programming Puzzle Party Organizer",
    characters: [
      {
        name: "Dr. Hash",
        role: "Programming Puzzle Party Organizer",
        description: "A Bitcoin expert who has created these challenges to help developers like you master the ecosystem.",
      },
      {
        name: "{{GITHUB_USERNAME}}",
        role: "Programming Puzzle Party Participant",
        description: "That's you - a brave developer ready to conquer the most challenging puzzles in the Bitcoin world.",
      },
    ],
  },
  content: `# 🎉 Programming Puzzle Party - Introduction

Welcome to the most exciting programming party in the Bitcoin ecosystem! You're about to dive into an adventure full of challenging puzzles that will turn you into an expert developer.

## 🎯 Your Welcome Mission

To officially start the Programming Puzzle Party, your first task is to explore the repository and choose your first challenge.

### Steps to follow:

1. **📋 Accept the GitHub Classroom assignment** (green button below)
2. **🔍 Explore the repository** and carefully read the README
3. **🧩 Choose your first puzzle:**
   - **Satoshi's Sudoku** - For logic and hash lovers
   - **Miner's Backpack** - For blockchain optimizers
   - **Lightning Routing** - For network navigators

4. **🚀 Start your adventure!**

## 🏆 What you'll find in the repository?

- **Detailed instructions** for each challenge
- **Clear evaluation criteria**
- **Step-by-step development process**
- **Support** via Discord

## 🎊 The party awaits you!

Once you accept the assignment, you'll have full access to all puzzles. Each one is designed to teach you fundamental aspects of Bitcoin and Lightning Network in a fun and interactive way.

**Dr. Hash is waiting for you in the repository. Don't keep him waiting!** 🎩`,
  resources: [
    {
      title: "Bitcoin SHA-256 Documentation",
      url: "https://en.bitcoin.it/wiki/SHA-256",
      type: "documentation",
    },
    {
      title: "Node.js Crypto Module",
      url: "https://nodejs.org/api/crypto.html",
      type: "documentation",
    },
  ],
  validator: {
    language: "javascript",
    testCases: [],
    validate: async () => ({
      success: true,
      message:
        "This is a GitHub Classroom challenge. Validation is handled by the external repository.",
      passedTests: 0,
      totalTests: 0,
    }),
  },
};
