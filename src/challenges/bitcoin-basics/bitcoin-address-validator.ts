import { Challenge } from '@/types/challenge'

export const bitcoinAddressValidator: Challenge = {
  metadata: {
    id: 'bitcoin-address-validator',
    title: 'Bitcoin Address Validator',
    description: 'Learn to validate Bitcoin addresses using Base58Check encoding',
    difficulty: 'intermediate',
    category: 'bitcoin-basics',
    estimatedTime: 30,
    points: 150,
    chapterNumber: 2,
    order: 2,
    type: 'inline'
  },
  story: {
    chapterTitle: 'The Address Guardian',
    introduction: `In the Bitcoin world, addresses are like keys that protect funds. 🔐

Dr. Hash has entrusted you with a crucial mission: create a Bitcoin address validator to protect users from sending funds to invalid addresses.`,
    context: `Bitcoin addresses use a special encoding system called Base58Check that:

• **Removes confusing characters** (0, O, I, l) to prevent errors
• **Includes a checksum** to detect typos
• **Uses a prefix** that identifies the address type

Your validator must verify that an address has the correct format and that its checksum is valid.`,
    objective: `Implement a function that validates Bitcoin Legacy addresses (starting with '1').

**Requirements:**
1. Address must start with '1'
2. Must be between 26 and 35 characters long
3. Must only contain valid Base58 characters
4. Checksum must be correct

**Tip:** A valid example address is: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2'`,
    conclusion: `Excellent work! You've created a robust Bitcoin address validator.

This type of validation is fundamental in any Bitcoin application to prevent loss of funds due to mistyped addresses.

Dr. Hash is impressed with your precision. You continue advancing in your Bitcoin journey! 🚀`,
    narrator: 'Dr. Hash - Bitcoin Security Guardian',
    characters: [
      {
        name: 'Dr. Hash',
        role: 'Bitcoin Security Expert',
        description: 'A specialist who teaches best practices for handling Bitcoin addresses and transactions securely.'
      }
    ]
  },
  content: `# Bitcoin Address Validator

## The Challenge

Create a validator for Bitcoin Legacy addresses using Base58Check encoding.

## Background

Bitcoin addresses use Base58Check encoding which:
- Eliminates visually similar characters (0, O, I, l)
- Includes a checksum for error detection
- Uses a version prefix (1 for mainnet P2PKH)

## Requirements

\`\`\`javascript
function validateBitcoinAddress(address) {
  // Your code here
}
\`\`\`

### Validation Rules

1. Must start with '1'
2. Length between 26-35 characters
3. Only Base58 characters allowed
4. Valid checksum

### Test Cases

- \`validateBitcoinAddress('1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2')\` → true
- \`validateBitcoinAddress('3J98t1WpEZ73CNmYviecrnyiWrnqRhWNLy')\` → false (starts with 3)
- \`validateBitcoinAddress('1InvalidAddress')\` → false

## Tips

- Use Base58 alphabet: 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz
- Checksum is first 4 bytes of double SHA-256 hash`,
  initialCode: `function validateBitcoinAddress(address) {
  // Validate Bitcoin Legacy address (P2PKH)
  // Must start with '1' and have valid Base58Check encoding

  // Your code here

}`,
  validator: {
    language: 'javascript',
    testCases: [
      {
        name: 'Valid address test',
        input: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        expectedOutput: true
      },
      {
        name: 'Invalid prefix test',
        input: '3BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        expectedOutput: false
      },
      {
        name: 'Too short test',
        input: '1BvBM',
        expectedOutput: false
      },
      {
        name: 'Invalid characters test',
        input: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaN0N2',
        expectedOutput: false
      }
    ],
    validate: async (userCode: string, _userOutput: unknown) => {
      try {
        // Execute user code in a safe context
        const func = new Function(userCode + '; return validateBitcoinAddress')
        const validateBitcoinAddress = func()

        if (typeof validateBitcoinAddress !== 'function') {
          return {
            success: false,
            message: 'Function validateBitcoinAddress not found or is not a function',
          }
        }

        // Test cases
        const testCases = [
          { input: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', expected: true, name: 'Valid Legacy address' },
          { input: '3BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2', expected: false, name: 'Invalid prefix (3)' },
          { input: '1BvBM', expected: false, name: 'Too short' },
          { input: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaN0N2', expected: false, name: 'Contains invalid character (0)' },
          { input: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2TooLong', expected: false, name: 'Too long' },
          { input: 'invalid-address', expected: false, name: 'Invalid format' },
        ]

        let passedTests = 0
        const errors: string[] = []

        for (const testCase of testCases) {
          try {
            const result = validateBitcoinAddress(testCase.input)
            if (result === testCase.expected) {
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
            ? '🎉 Perfect! Your Bitcoin address validator works correctly!'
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
      title: 'Bitcoin Address Format',
      url: 'https://en.bitcoin.it/wiki/Address',
      type: 'documentation'
    },
    {
      title: 'Base58Check Encoding',
      url: 'https://en.bitcoin.it/wiki/Base58Check_encoding',
      type: 'documentation'
    },
    {
      title: 'Bitcoin Address Glossary',
      url: 'https://bitcoin.org/en/glossary/address',
      type: 'documentation'
    }
  ]
}
