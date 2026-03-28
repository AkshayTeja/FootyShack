import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ competition: string }> }
) {
  const apiKey = process.env.FOOTBALL_DATA_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'FOOTBALL_DATA_API_KEY is not set' },
      { status: 500 }
    );
  }

  const { competition } = await params;

  const res = await fetch(
    `https://api.football-data.org/v4/competitions/${competition}/teams`,
    {
      headers: { 'X-Auth-Token': apiKey },
      next: { revalidate: 86400 },
    }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: `football-data.org error: ${res.status}` },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}