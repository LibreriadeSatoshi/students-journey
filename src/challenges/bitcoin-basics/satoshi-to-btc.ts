import { Challenge } from '@/types/challenge'

export const satoshiToBtc: Challenge = {
  metadata: {
    id: 'satoshi-to-btc',
    title: 'Satoshi to BTC Converter',
    description: 'Learn Bitcoin unit conversions by implementing a satoshi to BTC converter',
    difficulty: 'beginner',
    category: 'bitcoin-basics',
    estimatedTime: 15,
    points: 50,
    chapterNumber: 1,
    order: 3,
    type: 'inline'
  },
  story: {
    chapterTitle: 'The Unit Conversion Challenge',
    introduction: `Welcome to your first practical Bitcoin coding challenge!

Dr. Hash has a simple but essential task for you: understanding and converting between Bitcoin's base units. While this may seem basic, mastering unit conversions is crucial for any Bitcoin developer.`,
    context: `In Bitcoin, the smallest unit is called a **satoshi** (named after Bitcoin's creator, Satoshi Nakamoto). One Bitcoin equals 100,000,000 satoshis.

Why is this important?

• Most Bitcoin transactions work with satoshis internally
• Precision matters - floating point errors can be costly
• Understanding units is fundamental to Bitcoin development

Your challenge is to create a function that accurately converts satoshis to BTC.`,
    objective: `Write a JavaScript function called \`satoshiToBtc\` that:

1. Takes a number of satoshis as input
2. Returns the equivalent amount in BTC
3. Handles precision correctly
4. Works for all test cases

Remember: 1 BTC = 100,000,000 satoshis`,
    conclusion: `Excellent work! You've mastered Bitcoin unit conversions.

This fundamental skill will serve you well throughout your Bitcoin development journey. Understanding how to work with satoshis and BTC is the foundation for handling transactions, fees, and amounts correctly.

Dr. Hash is impressed! 🎓`,
    narrator: 'Dr. Hash - Bitcoin Fundamentals Expert',
    characters: [
      {
        name: 'Dr. Hash',
        role: 'Bitcoin Fundamentals Expert',
        description: 'Your guide to understanding the core concepts of Bitcoin development.'
      }
    ]
  },
  content: `# Satoshi to BTC Converter

## The Challenge

Create a function that converts satoshis (the smallest Bitcoin unit) to BTC.

## Background

Bitcoin uses multiple units:
- **1 BTC** = 100,000,000 satoshis
- **1 satoshi** = 0.00000001 BTC

Your function should handle this conversion accurately.

## Requirements

\`\`\`javascript
function satoshiToBtc(satoshis) {
  // Your code here
}
\`\`\`

### Test Cases

- \`satoshiToBtc(100000000)\` should return \`1.0\`
- \`satoshiToBtc(50000000)\` should return \`0.5\`
- \`satoshiToBtc(1)\` should return \`0.00000001\`
- \`satoshiToBtc(0)\` should return \`0\`

## Tips

- Remember: 1 BTC = 100,000,000 satoshis
- Be careful with floating point precision
- Handle edge cases like zero`,
  initialCode: `function satoshiToBtc(satoshis) {
  // TODO: Convert satoshis to BTC
  // Remember: 1 BTC = 100,000,000 satoshis

  return 0 // Replace this with your implementation
}

// Test your function
console.log(satoshiToBtc(100000000)) // Should be 1.0
console.log(satoshiToBtc(50000000))  // Should be 0.5
console.log(satoshiToBtc(1))         // Should be 0.00000001`,
  validator: {
    language: 'javascript',
    testCases: [
      {
        name: '1 BTC test',
        input: 100000000,
        expectedOutput: 1.0
      },
      {
        name: '0.5 BTC test',
        input: 50000000,
        expectedOutput: 0.5
      },
      {
        name: '1 satoshi test',
        input: 1,
        expectedOutput: 0.00000001
      },
      {
        name: 'Zero test',
        input: 0,
        expectedOutput: 0
      }
    ],
    validate: async (userCode: string, _userOutput: unknown) => {
      try {
        // Execute user code in a safe context
        const func = new Function(userCode + '; return satoshiToBtc')
        const satoshiToBtc = func()

        if (typeof satoshiToBtc !== 'function') {
          return {
            success: false,
            message: 'Function satoshiToBtc not found or is not a function',
          }
        }

        // Test cases
        const testCases = [
          { input: 100000000, expected: 1.0, name: '1 BTC conversion' },
          { input: 50000000, expected: 0.5, name: '0.5 BTC conversion' },
          { input: 1, expected: 0.00000001, name: '1 satoshi conversion' },
          { input: 0, expected: 0, name: 'Zero satoshis' },
          { input: 25000000, expected: 0.25, name: '0.25 BTC conversion' },
          { input: 123456789, expected: 1.23456789, name: 'Decimal precision test' },
        ]

        let passedTests = 0
        const errors: string[] = []

        for (const testCase of testCases) {
          try {
            const result = satoshiToBtc(testCase.input)

            // Check if result is close enough (handle floating point precision)
            const tolerance = 1e-10
            const isCorrect = Math.abs(result - testCase.expected) < tolerance

            if (isCorrect) {
              passedTests++
            } else {
              errors.push(`${testCase.name}: Expected ${testCase.expected}, got ${result}`)
            }
          } catch (error) {
            errors.push(`${testCase.name}: Error executing function - ${error}`)
          }
        }

        const allPassed = passedTests === testCases.length

        return {
          success: allPassed,
          message: allPassed
            ? '🎉 Perfect! Your satoshi converter works flawlessly!'
            : `${passedTests}/${testCases.length} tests passed. Check the errors below.`,
          passedTests,
          totalTests: testCases.length,
          errors: errors.length > 0 ? errors : undefined,
        }
      } catch (error) {
        return {
          success: false,
          message: `Error running your code: ${error}`,
          errors: [error?.toString() || 'Unknown error'],
        }
      }
    },
  },
  resources: [
    {
      title: 'Bitcoin Units - Bitcoin Wiki',
      url: 'https://en.bitcoin.it/wiki/Units',
      type: 'documentation'
    },
    {
      title: 'Satoshi Unit Explanation',
      url: 'https://en.bitcoin.it/wiki/Satoshi_(unit)',
      type: 'documentation'
    }
  ]
}