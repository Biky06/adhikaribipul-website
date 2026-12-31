import fs from 'fs';
import path from 'path';
import { Inquiry } from '../types';

const dataFilePath = path.join(__dirname, '..', '..', 'data', 'inquiries.json');

// Ensure data folder exists
const dataDir = path.dirname(dataFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// In-memory cache + file storage
let inquiriesStore: Inquiry[] = [];

try {
  if (fs.existsSync(dataFilePath)) {
    const raw = fs.readFileSync(dataFilePath, 'utf-8');
    inquiriesStore = JSON.parse(raw);
  }
} catch (err) {
  console.warn('Could not read existing inquiries file, initializing empty store.');
  inquiriesStore = [];
}

export const saveInquiry = async (inquiry: Inquiry): Promise<Inquiry> => {
  inquiriesStore.unshift(inquiry);
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(inquiriesStore, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing inquiries to file:', err);
  }
  return inquiry;
};

export const getInquiries = async (): Promise<Inquiry[]> => {
  return [...inquiriesStore];
};
