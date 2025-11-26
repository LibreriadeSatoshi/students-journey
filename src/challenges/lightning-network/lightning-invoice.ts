import { Challenge } from '@/types/challenge'

export const lightningInvoiceChallenge: Challenge = {
  metadata: {
    id: 'lightning-invoice',
    title: 'Lightning Invoice Parser',
    description: 'Parse and decode Lightning Network payment invoices (BOLT11)',
    difficulty: 'intermediate',
    category: 'lightning-network',
    estimatedTime: 30,
    points: 200,
    prerequisites: ['challenge-prerequisites.bitcoin-hash-256'],
    chapterNumber: 2,
    order: 2,
  },
  story: {
    chapterTitle: 'Lightning: The Network of the Future',
    introduction: `After mastering hashes, Dr. Hash takes you to a new area of the lab: the Lightning Network operations center.

"Excellent work with SHA-256," he says with a smile. "Now it's time to explore the layer that makes Bitcoin truly useful for instant payments."`,
    context: `Lightning Network is Bitcoin's Layer 2 that enables instant and nearly free payments. BOLT11 invoices are like smart QR codes that contain all the information needed to make a payment.

Your new mentor, Lightning Lily, is a Lightning protocol expert who has helped process millions of transactions.`,
    objective: `Your mission is now more complex: create a parser that can decode Lightning invoices.

Develop the parseInvoice() function that can:
- Identify if it's mainnet or testnet
- Extract payment information
- Decode structured invoice data`,
    conclusion: `Amazing! You've unlocked the power of Lightning Network.

With this knowledge, you can process instant Bitcoin payments. You've taken a big step towards becoming a complete ecosystem developer.

The adventure continues...`,
    narrator: 'Lightning Lily - Layer 2 Expert',
    characters: [
      {
        name: 'Lightning Lily',
        role: 'Lightning Network Specialist',
        description: 'A developer who has built some of the most popular Lightning wallets.'
      },
      {
        name: 'Dr. Hash',
        role: 'Cryptography Mentor',
        description: 'Your previous mentor, who continues to watch your progress with pride.'
      }
    ]
  },
  content: `# Lightning Invoice Parser

## The Challenge

Build a parser to decode Lightning Network payment invoices (BOLT11).

## Background

Lightning Network invoices (BOLT11) encode payment information including:
- Network (mainnet, testnet)
- Amount
- Payment hash
- Expiration time
- Route hints

## Requirements

\`\`\`javascript
function parseInvoice(invoice) {
  // Your code here
}
\`\`\`

### Parse Information

- Network prefix (lnbc = mainnet, lnbt = testnet)
- Amount and currency
- Payment hash
- Description
- Expiration

### Example Invoice

\`\`\`
lnbc2500u1pvjluezpp5qqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqqqsyqcyq5rqwzqfqypqdq5xysxxatsyp3k7enxv4jsxqzpuaztrnwngzn3kdzw5hydlzf03qdgm2hdq27cqv3agm2awhz5se903vruatfhq77w3ls4evs3ch9zw97j25emudupq63nyw24cg27h2rspfj9srp
\`\`\`

## Tips

- BOLT11 uses bech32 encoding
- Parse prefix to determine network
- Decode data section for payment details`,
  initialCode: `function parseInvoice(invoice) {
  // Parse BOLT11 Lightning Network invoice
  // Returns object with invoice details

  // Your code here

}`,
  validator: {
    language: 'javascript',
    testCases: [
      {
        name: 'Basic invoice parsing',
        input: 'lnbc1',
        expectedOutput: { network: 'mainnet' }
      }
    ],
    validate: async (userCode: string, userOutput: unknown) => {
      try {
        if (!userOutput || typeof userOutput !== 'object') {
          return {
            success: false,
            message: 'Function should return an object with parsed invoice data',
          }
        }

        return {
          success: true,
          message: 'Invoice parsing challenge completed! This is a complex topic - great work!',
          passedTests: 1,
          totalTests: 1,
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
      title: 'BOLT11 Specification',
      url: 'https://github.com/lightning/bolts/blob/master/11-payment-encoding.md',
      type: 'documentation'
    },
    {
      title: 'Lightning Network',
      url: 'https://lightning.network/',
      type: 'documentation'
    }
  ]
}
