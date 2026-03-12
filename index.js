#!/usr/bin/env node

const crypto = require('crypto');

function printUsage() {
  console.log('Usage: node index.js <length> <useLetters> <useDigits> <useSymbols>');
  console.log('  <length>      - positive integer (e.g. 12)');
  console.log('  <useLetters>  - true|false (include A-Z, a-z)');
  console.log('  <useDigits>   - true|false (include 0-9)');
  console.log('  <useSymbols>  - true|false (include symbols like !@#$)');
}

function parseBool(value) {
  if (typeof value !== 'string') return false;
  const v = value.toLowerCase();
  return v === 'true' || v === '1' || v === 'yes' || v === 'y';
}

function generatePassword(length, useLetters, useDigits, useSymbols) {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  const symbols = '!@#$%^&*()-_=+[]{};:,.<>/?';

  let charset = '';
  if (useLetters) charset += letters;
  if (useDigits) charset += digits;
  if (useSymbols) charset += symbols;

  if (!charset) {
    throw new Error('Character set is empty. Enable at least one of letters/digits/symbols.');
  }

  const chars = charset.split('');
  const bytes = crypto.randomBytes(length);
  let password = '';

  for (let i = 0; i < length; i++) {
    const index = bytes[i] % chars.length;
    password += chars[index];
  }

  return password;
}

function main() {
  const args = process.argv.slice(2);

  if (args.length < 4) {
    printUsage();
    process.exit(1);
  }

  const length = parseInt(args[0], 10);
  const useLetters = parseBool(args[1]);
  const useDigits = parseBool(args[2]);
  const useSymbols = parseBool(args[3]);

  if (!Number.isInteger(length) || length <= 0) {
    console.error('Error: <length> must be a positive integer.');
    process.exit(1);
  }

  try {
    const password = generatePassword(length, useLetters, useDigits, useSymbols);
    console.log(password);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

