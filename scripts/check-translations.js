#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking translation keys and values...\n');

// Load translation files
const enPath = path.join(__dirname, '../locales/en.json');
const esPath = path.join(__dirname, '../locales/es.json');

const enContent = JSON.parse(fs.readFileSync(enPath, 'utf-8'));
const esContent = JSON.parse(fs.readFileSync(esPath, 'utf-8'));

// Check challenge files
const challengesPath = path.join(__dirname, '../src/challenges');

function getAllChallenges(dir) {
  const challenges = [];

  function scan(currentDir) {
    const files = fs.readdirSync(currentDir);

    for (const file of files) {
      const filePath = path.join(currentDir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        scan(filePath);
      } else if (file.endsWith('.ts') && !file.includes('index') && !file.includes('config')) {
        challenges.push(filePath);
      }
    }
  }

  scan(dir);
  return challenges;
}

const challengeFiles = getAllChallenges(challengesPath);

console.log(`📁 Found ${challengeFiles.length} challenge files\n`);

let totalIssues = 0;
const challengeIds = [];

// Check each challenge file
for (const filePath of challengeFiles) {
  const content = fs.readFileSync(filePath, 'utf-8');

  // Extract challenge ID
  const idMatch = content.match(/id:\s*['"]([^'"]+)['"]/);
  if (!idMatch) {
    console.log(`⚠️  No ID found in ${path.basename(filePath)}`);
    totalIssues++;
    continue;
  }

  const challengeId = idMatch[1];
  challengeIds.push(challengeId);

  console.log(`\n📋 Checking: ${challengeId}`);
  console.log(`   File: ${path.basename(filePath)}`);

  // Check if challenge uses translation keys or hardcoded values
  const usesTranslationKeys = content.includes('challengeContent.');

  if (usesTranslationKeys) {
    console.log(`   ⚠️  WARNING: File uses translation keys instead of hardcoded values`);
    console.log(`   This will show keys in the UI instead of content!`);
    totalIssues++;
  } else {
    console.log(`   ✅ Uses hardcoded English content (correct)`);
  }

  // Check if translations exist in JSON files
  const hasEnTranslation = enContent.challengeContent && enContent.challengeContent[challengeId];
  const hasEsTranslation = esContent.challengeContent && esContent.challengeContent[challengeId];

  console.log(`   EN translation: ${hasEnTranslation ? '✅ Found' : '❌ Missing'}`);
  console.log(`   ES translation: ${hasEsTranslation ? '✅ Found' : '❌ Missing'}`);

  if (!hasEsTranslation) {
    totalIssues++;
  }

  // Check for complete story translations in Spanish
  if (hasEsTranslation && esContent.challengeContent[challengeId].story) {
    const story = esContent.challengeContent[challengeId].story;
    const requiredFields = ['chapterTitle', 'introduction', 'context', 'objective', 'conclusion', 'narrator', 'characters'];

    for (const field of requiredFields) {
      if (!story[field]) {
        console.log(`   ⚠️  Missing story.${field} in ES translation`);
        totalIssues++;
      }
    }
  }
}

console.log('\n\n📊 SUMMARY');
console.log('='.repeat(50));
console.log(`Total challenges checked: ${challengeFiles.length}`);
console.log(`Total issues found: ${totalIssues}`);

if (totalIssues === 0) {
  console.log('\n✅ All translations are correctly configured!');
  process.exit(0);
} else {
  console.log('\n⚠️  Some issues need attention.');
  console.log('\nRECOMMENDATIONS:');
  console.log('1. Challenge files should have hardcoded English content');
  console.log('2. Spanish translations should be in locales/es.json');
  console.log('3. The page components will use translations when available');
  process.exit(1);
}
