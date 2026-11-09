'use client';

import React, { useState, useMemo } from 'react';
import { TargetFormation, FormationCandidate, ExamScoreResult } from '@/types/exam';
import { mockFormations, generateFormationLeaderboard } from '@/data/mockFormations';
import { saveTargetFormation, loadTargetFormation } from '@/lib/storage';
import { Award, ShieldAlert, CheckCircle2, X, Search, Filter, AlertCircle, Building2, MapPin } from 'lucide-react';

interface FormationRadarModalProps {
  scoreResult?: ExamScoreResult;
  onClose: () => void;
}

export const FormationRadarModal: React.FC<FormationRadarModalProps> = ({ scoreResult, onClose }) => {
  const [selectedFormationId, setSelectedFormationId] = useState<string>(() => {
    return loadTargetFormation() || mockFormations[0].id;
  });
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentFormation = useMemo(() => {
    return mockFormations.find(f => f.id === selectedFormationId) || mockFormations[0];
  }, [selectedFormationId]);

  const handleSelectFormation = (id: string) => {
    setSelectedFormationId(id);
    saveTargetFormation(id);
  };

  const userScoreParam = scoreResult
    ? {
        twk: scoreResult.scoreTWK,
        tiu: scoreResult.scoreTIU,
        tkp: scoreResult.scoreTKP,
        total: scoreResult.totalScore,
        isPassed: scoreResult.isPassedAll,
      }
    : undefined;

  const leaderboard = useMemo(() => {
    return generateFormationLeaderboard(currentFormation, userScoreParam);
  }, [currentFormation, userScoreParam]);

  const userRankData = leaderboard.find(c => c.isCurrentUser);
  const userRank = userRankData?.rank || null;

  // Status kelulusan zona 3x kuota
  const isInsideQuota3x = userRank !== null && userRank <= currentFormation.kuota3x && (userRankData?.isPassed ?? false);
  const isInsideQuotaDirect = userRank !== null && userRank <= currentFormation.kuota && (userRankData?.isPassed ?? false);

  const filteredLeaderboard = leaderboard.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-5xl w-full p-5 md:p-7 shadow-2xl border border-slate-300 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-slate-900">
                Radar Persaingan Formasi Real-Time
              </h2>
              <p className="text-xs text-slate-500">
                Simulasi Perankingan & Prediksi Masuk Ambang Batas 3x Kuota SKB BKN
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formation Selector Dropdown */}
        <div className="py-3 border-b border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-600 block mb-1">
              Pilih Target Instansi & Jabatan Formasi Anda:
            </label>
            <select
              value={selectedFormationId}
              onChange={e => handleSelectFormation(e.target.value)}
              className="w-full text-xs md:text-sm font-semibold p-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {mockFormations.map(form => (
                <option key={form.id} value={form.id}>
                  {form.instansi} - {form.jabatan} ({form.lokasi})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-emerald-800 uppercase block">Kuota Formasi</span>
              <span className="text-lg font-black text-emerald-950">{currentFormation.kuota} Kursi</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] font-bold text-emerald-800 uppercase block">Batas 3x Kuota (SKB)</span>
              <span className="text-lg font-black text-emerald-600">{currentFormation.kuota3x} Peserta</span>
            </div>
          </div>
        </div>

        {/* User Rank Status Card */}
        {userRankData ? (
          <div className={`mt-4 p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isInsideQuota3x
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                isInsideQuota3x ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
              }`}>
                {isInsideQuota3x ? <CheckCircle2 className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-extrabold px-2 py-0.5 rounded tracking-wide bg-white shadow-sm">
                    {isInsideQuota3x ? '🟢 ZONA AMAN (LOLOS KE SKB)' : '🔴 ZONA TIDAK LOLOS'}
                  </span>
                  <span className="text-xs font-semibold">
                    Peringkat #{userRank} dari {leaderboard.length} Pelamar
                  </span>
                </div>
                <p className="text-sm font-bold mt-1">
                  Skor Anda: {userRankData.totalScore} (TWK: {userRankData.scoreTWK}, TIU: {userRankData.scoreTIU}, TKP: {userRankData.scoreTKP})
                </p>
                <p className="text-xs opacity-90">
                  {isInsideQuota3x
                    ? `Selamat! Posisi Anda aman di dalam kuota 3x formasi (${currentFormation.kuota3x} besar) untuk melaju ke tahap ujian SKB.`
                    : userRankData.isPassed
                    ? `Anda lolos passing grade, tetapi peringkat #${userRank} belum menembus kuota 3x (${currentFormation.kuota3x} besar). Tingkatkan skor Anda!`
                    : `Anda belum lolos ambang batas (Passing Grade) di salah satu subtes SKD.`}
                </p>
              </div>
            </div>

            <div className="text-center sm:text-right shrink-0">
              <span className="text-xs font-bold uppercase opacity-80 block">Posisi Anda</span>
              <span className="text-3xl font-black">
                #{userRank} <span className="text-sm font-semibold">/ {currentFormation.kuota3x}</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Selesaikan simulasi ujian Anda terlebih dahulu untuk melihat posisi peringkat personal Anda di formasi ini.</span>
          </div>
        )}

        {/* Leaderboard Table with Search */}
        <div className="mt-4 flex-1 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between pb-2 mb-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Papan Peringkat Pelamar Formasi ({leaderboard.length} Peserta)
            </h4>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Cari nama peserta..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 w-44 sm:w-56 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto border border-slate-200 rounded-lg scrollbar-thin">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f1f5f9] text-slate-700 font-bold sticky top-0 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Rank</th>
                  <th className="py-2.5 px-3">Nama Peserta</th>
                  <th className="py-2.5 px-2 text-center">TWK (65)</th>
                  <th className="py-2.5 px-2 text-center">TIU (80)</th>
                  <th className="py-2.5 px-2 text-center">TKP (166)</th>
                  <th className="py-2.5 px-3 text-right">Total Skor</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeaderboard.map((cand, idx) => {
                  const isCutoff = cand.rank === currentFormation.kuota3x;
                  return (
                    <React.Fragment key={idx}>
                      <tr className={`transition ${
                        cand.isCurrentUser
                          ? 'bg-amber-100/80 font-bold border-2 border-amber-500'
                          : cand.rank <= currentFormation.kuota3x
                          ? 'hover:bg-emerald-50/50'
                          : 'hover:bg-slate-50 opacity-75'
                      }`}>
                        <td className="py-2 px-3 font-extrabold text-slate-800">
                          #{cand.rank}
                        </td>
                        <td className="py-2 px-3 font-medium text-slate-900 flex items-center gap-1.5">
                          {cand.name}
                          {cand.isCurrentUser && (
                            <span className="text-[10px] bg-amber-500 text-white px-1.5 py-0.2 rounded font-extrabold">
                              YOU
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2 text-center text-slate-700">{cand.scoreTWK}</td>
                        <td className="py-2 px-2 text-center text-slate-700">{cand.scoreTIU}</td>
                        <td className="py-2 px-2 text-center text-slate-700">{cand.scoreTKP}</td>
                        <td className="py-2 px-3 text-right font-black text-slate-900">{cand.totalScore}</td>
                        <td className="py-2 px-3 text-center">
                          {cand.isPassed ? (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                              Lolos PG
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded">
                              Gagal PG
                            </span>
                          )}
                        </td>
                      </tr>

                      {/* Batas Garis Kuota 3x SKB */}
                      {isCutoff && (
                        <tr className="bg-red-500 text-white font-bold text-[11px] text-center">
                          <td colSpan={7} className="py-1 px-3">
                            ✂️ BATAS AMBANG 3X KUOTA FORMASI ({currentFormation.kuota3x} BESAR) UNTUK LOLOS KE TAHAP SKB ✂️
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs transition"
          >
            Tutup Radar
          </button>
        </div>
      </div>
    </div>
  );
};
