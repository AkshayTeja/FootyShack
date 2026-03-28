"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LOCALITIES } from "@/lib/constants";
import { useTeams } from "@/hooks/useTeams";

type OnboardingModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedClub: string;
  onClubChange: (val: string) => void;
  selectedLocality: string;
  onLocalityChange: (val: string) => void;
  onCompleteSignup: () => void;
};

export default function OnboardingModal({
  open,
  onOpenChange,
  selectedClub,
  onClubChange,
  selectedLocality,
  onLocalityChange,
  onCompleteSignup,
}: OnboardingModalProps) {
  const isReady = selectedClub && selectedLocality;

  // Fetches from football-data.org — falls back to ISL teams if no API key set.
  // Change competitionCode to any free-tier competition:
  //   'PL'  → Premier League
  //   'CL'  → Champions League
  //   'PD'  → La Liga
  //   'BL1' → Bundesliga
  //   'SA'  → Serie A
  const {
    teams,
    loading: teamsLoading,
    error: teamsError,
  } = useTeams({
    competitionCode: "PL",
  });

  const selectTriggerStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "2px",
    color: "white",
    fontFamily: "DM Mono, monospace",
    fontSize: "0.82rem",
    height: "44px",
  };

  const selectContentStyle = {
    background: "#1e2128",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "2px",
  };

  const selectItemStyle = {
    color: "rgba(255,255,255,0.75)",
    fontFamily: "DM Mono, monospace",
    fontSize: "0.82rem",
  };

  const labelStyle = {
    fontSize: "0.7rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "var(--muted)",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        style={{
          background: "var(--charcoal)",
          border: "1px solid rgba(204,255,0,0.15)",
          borderRadius: "2px",
          maxWidth: "440px",
          padding: "40px",
        }}
      >
        <div className="corner-accent" />
        <div className="corner-accent-bl" />

        <DialogHeader style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "12px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                background: "var(--volt)",
                borderRadius: "2px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
              }}
            >
              ⚽
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: "0.7rem",
                color: "var(--volt)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Setup Profile
            </span>
          </div>

          <DialogTitle
            className="font-display"
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.02em",
              color: "white",
              lineHeight: 1,
            }}
          >
            Pick your
            <br />
            side.
          </DialogTitle>
        </DialogHeader>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Club select */}
          <div>
            <label className="font-mono" style={labelStyle}>
              Which club do you bleed?
            </label>

            {teamsLoading ? (
              <div
                style={{
                  ...selectTriggerStyle,
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "0 12px",
                  color: "var(--muted)",
                }}
              >
                <Loader2
                  size={14}
                  style={{ animation: "spin 1s linear infinite" }}
                />
                <span className="font-mono" style={{ fontSize: "0.82rem" }}>
                  Loading teams...
                </span>
              </div>
            ) : (
              <Select value={selectedClub} onValueChange={onClubChange}>
                <SelectTrigger style={selectTriggerStyle}>
                  <SelectValue placeholder="Select your club" />
                </SelectTrigger>
                <SelectContent style={selectContentStyle}>
                  {teams.map((team) => (
                    <SelectItem
                      key={team.id}
                      value={team.name}
                      style={selectItemStyle}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        {team.crest && (
                          <img
                            src={team.crest}
                            alt=""
                            style={{
                              width: "16px",
                              height: "16px",
                              objectFit: "contain",
                            }}
                          />
                        )}
                        {team.shortName || team.name}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {teamsError && (
              <p
                className="font-mono"
                style={{
                  fontSize: "0.65rem",
                  color: "#f87171",
                  marginTop: "6px",
                  letterSpacing: "0.05em",
                }}
              >
                Couldn't load live teams — showing defaults.
              </p>
            )}
          </div>

          {/* Locality select */}
          <div>
            <label className="font-mono" style={labelStyle}>
              Which area do you represent?
            </label>
            <Select value={selectedLocality} onValueChange={onLocalityChange}>
              <SelectTrigger style={selectTriggerStyle}>
                <SelectValue placeholder="Select your locality" />
              </SelectTrigger>
              <SelectContent style={selectContentStyle}>
                {LOCALITIES.map((loc) => (
                  <SelectItem key={loc} value={loc} style={selectItemStyle}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit */}
          <div style={{ marginTop: "8px" }}>
            <button
              className="btn-volt"
              onClick={onCompleteSignup}
              disabled={!isReady}
              style={{
                width: "100%",
                justifyContent: "center",
                fontSize: "1rem",
                padding: "16px",
              }}
            >
              Join FootyShack <ArrowRight size={18} />
            </button>
            <p
              className="font-mono"
              style={{
                fontSize: "0.68rem",
                color: "var(--muted)",
                textAlign: "center",
                marginTop: "12px",
                letterSpacing: "0.05em",
              }}
            >
              Free forever · No spam · Unsubscribe anytime
            </p>
          </div>
        </div>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </DialogContent>
    </Dialog>
  );
}
