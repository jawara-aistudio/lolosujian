import { TargetFormation, FormationCandidate } from '@/types/exam';

export const mockFormations: TargetFormation[] = [
  {
    id: 'kemenkumham-penjaga-tahanan',
    instansi: 'Kementerian Hukum dan HAM',
    jabatan: 'Penjaga Tahanan (SLTA/Sederajat)',
    kuota: 45,
    kuota3x: 135,
    lokasi: 'Kanwil Jawa Barat',
  },
  {
    id: 'kemenkeu-analis-kebijakan',
    instansi: 'Kementerian Keuangan RI',
    jabatan: 'Analis Kebijakan Ahli Pertama (S1)',
    kuota: 20,
    kuota3x: 60,
    lokasi: 'Pusat (DKI Jakarta)',
  },
  {
    id: 'kejaksaan-pengelola-perkara',
    instansi: 'Kejaksaan Republik Indonesia',
    jabatan: 'Pengelola Penanganan Perkara (D3/S1)',
    kuota: 30,
    kuota3x: 90,
    lokasi: 'Kejati Jawa Timur',
  },
  {
    id: 'bkn-analis-sdm-aparatur',
    instansi: 'Badan Kepegawaian Negara (BKN)',
    jabatan: 'Analis SDM Aparatur Ahli Pertama (S1)',
    kuota: 15,
    kuota3x: 45,
    lokasi: 'BKN Pusat',
  },
  {
    id: 'kemendikbud-pranata-komputer',
    instansi: 'Kemendikbudristek',
    jabatan: 'Pranata Komputer Ahli Pertama (S1 TI/Ilkom)',
    kuota: 25,
    kuota3x: 75,
    lokasi: 'Direktorat Jenderal Dikti',
  },
];

// Generates simulated competitor scores for a selected formation
export function generateFormationLeaderboard(
  formation: TargetFormation,
  userScore?: { twk: number; tiu: number; tkp: number; total: number; isPassed: boolean }
): FormationCandidate[] {
  const candidates: FormationCandidate[] = [];
  const totalCompetitors = formation.kuota3x + 40; // Simulate enough competitors to show zone boundary

  const firstNames = ['Ahmad', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fajar', 'Gita', 'Hendra', 'Indah', 'Joko', 'Kartika', 'Lestari', 'Maulana', 'Nur', 'Oki', 'Putri', 'Rian', 'Siti', 'Taufik', 'Utami', 'Wahyu', 'Yusuf', 'Zahra'];
  const lastNames = ['Pratama', 'Saputra', 'Wijaya', 'Kusuma', 'Santoso', 'Hidayat', 'Wibowo', 'Nugroho', 'Siregar', 'Harahap', 'Lubis', 'Pangestu', 'Firmansyah', 'Setiawan', 'Ramadhan'];

  // Seed standard realistic score distribution around 370-490
  for (let i = 0; i < totalCompetitors; i++) {
    const fName = firstNames[i % firstNames.length];
    const lName = lastNames[(i * 3) % lastNames.length];
    
    // Higher ranks get higher scores
    const baseTotal = Math.max(310, Math.min(510, Math.round(485 - (i * 1.35) + (Math.sin(i * 99) * 12))));
    const tkp = Math.min(220, Math.max(150, Math.round(baseTotal * 0.40) + (i % 5)));
    const tiu = Math.min(170, Math.max(70, Math.round(baseTotal * 0.32) + (i % 4)));
    const twk = Math.max(50, baseTotal - tkp - tiu);
    const isPassed = twk >= 65 && tiu >= 80 && tkp >= 166;

    candidates.push({
      rank: 0,
      name: `${fName} ${lName}`,
      scoreTWK: twk,
      scoreTIU: tiu,
      scoreTKP: tkp,
      totalScore: twk + tiu + tkp,
      isPassed,
    });
  }

  // Inject current user if test is completed
  if (userScore) {
    candidates.push({
      rank: 0,
      name: 'Anda (Kandidat Aktif)',
      scoreTWK: userScore.twk,
      scoreTIU: userScore.tiu,
      scoreTKP: userScore.tkp,
      totalScore: userScore.total,
      isPassed: userScore.isPassed,
      isCurrentUser: true,
    });
  }

  // Sort by passing status first, then total score descending, then TKP, TIU, TWK (BKN tie-breaker rule)
  candidates.sort((a, b) => {
    if (a.isPassed !== b.isPassed) {
      return a.isPassed ? -1 : 1;
    }
    if (b.totalScore !== a.totalScore) {
      return b.totalScore - a.totalScore;
    }
    if (b.scoreTKP !== a.scoreTKP) {
      return b.scoreTKP - a.scoreTKP;
    }
    if (b.scoreTIU !== a.scoreTIU) {
      return b.scoreTIU - a.scoreTIU;
    }
    return b.scoreTWK - a.scoreTWK;
  });

  // Assign ranks
  return candidates.map((cand, idx) => ({
    ...cand,
    rank: idx + 1,
  }));
}
