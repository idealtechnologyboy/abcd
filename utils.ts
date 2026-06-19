import Papa from 'papaparse';
import { LeaderboardEntry, Stats } from './types';

// Authentic backup/initial data for Mind Spark Psychology Society
export const BACKUP_LEADERBOARD_DATA: LeaderboardEntry[] = [
  { msCode: "MS-402", name: "Abraham Maslow", totalScore: 98 },
  { msCode: "MS-101", name: "Dr. Jane Foster", totalScore: 95 },
  { msCode: "MS-304", name: "Jean Piaget", totalScore: 92 },
  { msCode: "MS-220", name: "B.F. Skinner", totalScore: 89 },
  { msCode: "MS-112", name: "Carl Rogers", totalScore: 88 },
  { msCode: "MS-440", name: "Elizabeth Loftus", totalScore: 85 },
  { msCode: "MS-201", name: "Erik Erikson", totalScore: 83 },
  { msCode: "MS-309", name: "Lev Vygotsky", totalScore: 81 },
  { msCode: "MS-115", name: "Sigmund Freud", totalScore: 78 },
  { msCode: "MS-108", name: "Viktor Frankl", totalScore: 94 },
  { msCode: "MS-502", name: "William James", totalScore: 87 },
  { msCode: "MS-311", name: "Karen Horney", totalScore: 91 },
  { msCode: "MS-205", name: "John Bowlby", totalScore: 86 }
];

export const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSESvC6W_nMznGsMRDkjJC01YwSB7NGqArUE2qWHAdaqFoTAzJCNJpGzi1uxpJsqRxhaAwP-scJM0T7/pub?gid=488593699&single=true&output=csv";

/**
 * Normalizes CSV row keys into a standardized LeaderboardEntry.
 */
export function normalizeLeaderboardData(rawRows: any[]): LeaderboardEntry[] {
  if (!Array.isArray(rawRows)) return [];

  return rawRows
    .map((row) => {
      let msCode = '';
      let name = '';
      let totalScore = 0;

      // Scan key names case-insensitively and extract matching field values
      for (const key of Object.keys(row)) {
        const normalizedKey = key.trim().toLowerCase();
        const value = String(row[key] || '').trim();

        if (
          normalizedKey === 'ms code' || 
          normalizedKey === 'mscode' || 
          normalizedKey.includes('code') || 
          normalizedKey === 'ms'
        ) {
          msCode = value;
        } else if (
          normalizedKey === 'name' || 
          normalizedKey.includes('name') || 
          normalizedKey.includes('student') || 
          normalizedKey.includes('member') || 
          normalizedKey.includes('player')
        ) {
          name = value;
        } else if (
          normalizedKey === 'score' || 
          normalizedKey === 'total score' || 
          normalizedKey === 'total' || 
          normalizedKey.includes('score') || 
          normalizedKey.includes('point')
        ) {
          // Extract purely numeric characters and decimals, discarding text
          const cleanedValue = value.replace(/[^0-9.-]/g, '');
          totalScore = parseFloat(cleanedValue) || 0;
        }
      }

      // Downstream fallback: if column mappings failed, extract values based on index
      if (!msCode && !name && totalScore === 0) {
        const values = Object.values(row);
        if (values.length >= 3) {
          msCode = String(values[0] || '').trim();
          name = String(values[1] || '').trim();
          totalScore = parseFloat(String(values[2]).replace(/[^0-9.-]/g, '')) || 0;
        }
      }

      return { msCode, name, totalScore };
    })
    // Ensure we have a valid name and code
    .filter(item => item.name && item.msCode);
}

/**
 * Fetch and parse the spreadsheet CSV directly in client.
 */
export async function fetchLeaderboardFromSheet(): Promise<LeaderboardEntry[]> {
  const response = await fetch(SHEET_CSV_URL, {
    headers: {
      'accept': 'text/csv,text/plain,application/csv'
    },
    mode: 'cors'
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch CSV: status ${response.status}`);
  }

  const csvText = await response.text();
  
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const parsedData = normalizeLeaderboardData(results.data);
          
          // Sort descending by score
          const sorted = parsedData.sort((a, b) => b.totalScore - a.totalScore);
          resolve(sorted);
        } catch (e) {
          reject(e);
        }
      },
      error: (error) => {
        reject(error);
      }
    });
  });
}

/**
 * Calculates essential distribution and total metrics.
 */
export function calculateStats(entries: LeaderboardEntry[]): Stats {
  if (entries.length === 0) {
    return {
      totalParticipants: 0,
      averageScore: 0,
      highestScore: 0,
      lowestScore: 0,
      totalPointsDist: 0
    };
  }

  const scores = entries.map(e => e.totalScore);
  const totalPointsDist = scores.reduce((sum, score) => sum + score, 0);
  const averageScore = Math.round((totalPointsDist / entries.length) * 10) / 10;
  const highestScore = Math.max(...scores);
  const lowestScore = Math.min(...scores);

  return {
    totalParticipants: entries.length,
    averageScore,
    highestScore,
    lowestScore,
    totalPointsDist
  };
}
