'use client';

import { useState, useEffect } from 'react';

export type Team = {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
};

type UseTeamsOptions = {
  competitionCode?: string;
};

type UseTeamsResult = {
  teams: Team[];
  loading: boolean;
  error: string | null;
};

const FALLBACK_TEAMS: Team[] = [
  { id: 1, name: 'Bengaluru FC',    shortName: 'BFC',   tla: 'BFC', crest: '' },
  { id: 2, name: 'FC Goa',          shortName: 'FCG',   tla: 'FCG', crest: '' },
  { id: 3, name: 'Mumbai City FC',  shortName: 'MCF',   tla: 'MCF', crest: '' },
  { id: 4, name: 'Mohun Bagan',     shortName: 'MBSG',  tla: 'MBG', crest: '' },
  { id: 5, name: 'Kerala Blasters', shortName: 'KBFC',  tla: 'KBL', crest: '' },
  { id: 6, name: 'Chennaiyin FC',   shortName: 'CFC',   tla: 'CFC', crest: '' },
];

export function useTeams({ competitionCode = 'PL' }: UseTeamsOptions = {}): UseTeamsResult {
  const [teams, setTeams] = useState<Team[]>(FALLBACK_TEAMS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeams = async () => {
      setLoading(true);
      setError(null);

      try {
        // Calls your own Next.js API route — no CORS issues
        const res = await fetch(`/api/teams/${competitionCode}`);

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `API error ${res.status}`);
        }

        const data = await res.json();

        const mapped: Team[] = (data.teams ?? []).map((t: any) => ({
          id: t.id,
          name: t.name,
          shortName: t.shortName,
          tla: t.tla,
          crest: t.crest,
        }));

        setTeams(mapped);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch teams');
        // fallback teams remain in state
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, [competitionCode]);

  return { teams, loading, error };
}