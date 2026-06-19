import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'
import { mockPredictions } from '@/data/mockPredictions'

export async function POST() {
  const supabase = await createClient()

  // Admin Check
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    console.log("Starting DB Seed...");
    
    // Iterate over mock predictions and insert into Supabase matches and predictions tables
    for (const prediction of mockPredictions) {
      
      // 1. Insert Match
      const { data: matchData, error: matchError } = await supabase
        .from('matches')
        .insert([{
          league: prediction.league,
          home_team: prediction.homeTeam,
          away_team: prediction.awayTeam,
          home_logo: prediction.homeLogo,
          away_logo: prediction.awayLogo,
          date: new Date().toISOString().split('T')[0], // Use today's date for mock data
          time: prediction.time,
          status: 'UPCOMING'
        }])
        .select()
        .single();
        
      if (matchError) throw matchError;
      
      // 2. Insert Prediction linked to match
      const { error: predError } = await supabase
        .from('predictions')
        .insert([{
          match_id: matchData.id,
          home_win_prob: prediction.probabilities.home,
          draw_prob: prediction.probabilities.draw,
          away_win_prob: prediction.probabilities.away,
          ai_tip: prediction.aiTip,
          ai_confidence: prediction.confidence,
          predicted_score: prediction.predictedScore
        }]);
        
      if (predError) throw predError;
    }

    return NextResponse.json({ success: true, message: 'Database successfully seeded with mock data.' })
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: (error as Error).message }, { status: 500 })
  }
}
