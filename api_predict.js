// Complete IPL 2026 Database as of April 14, 2026
const TEAMS_DATABASE = {
  "Sunrisers Hyderabad": {
    captain: "Ishan Kishan",
    players: [
      { name: "Ishan Kishan", role: "WK-Batsman", style: "Aggressive opener", bat_rating: 92, bowl_rating: 0, weakness: "None", form: 95 },
      { name: "Heinrich Klaasen", role: "WK-Batsman", style: "Spin basher", bat_rating: 94, bowl_rating: 0, weakness: "Pace", form: 98 },
      { name: "Abhishek Sharma", role: "Batsman", style: "Power hitter", bat_rating: 85, bowl_rating: 70, weakness: "Elite pace", form: 75 },
      { name: "Travis Head", role: "Batsman", style: "Aggressive starter", bat_rating: 88, bowl_rating: 0, weakness: "Inconsistent", form: 65 },
      { name: "Nitish Reddy", role: "All-rounder", style: "Emerging talent", bat_rating: 82, bowl_rating: 75, weakness: "Inexperience", form: 85 },
      { name: "Pat Cummins", role: "Bowler", style: "Strike bowler", bat_rating: 60, bowl_rating: 90, weakness: "Death overs", form: 80 },
      { name: "Praful Hinge", role: "Bowler", style: "Debutant", bat_rating: 40, bowl_rating: 88, weakness: "Inexperienced", form: 95 },
      { name: "Sakib Hussain", role: "Bowler", style: "Debutant", bat_rating: 35, bowl_rating: 89, weakness: "Inexperienced", form: 96 },
      { name: "Mohammed Shami", role: "Bowler", style: "Swing master", bat_rating: 50, bowl_rating: 88, weakness: "Death overs", form: 75 },
      { name: "Harshal Patel", role: "Bowler", style: "Slower ball", bat_rating: 55, bowl_rating: 84, weakness: "Expensive", form: 70 }
    ]
  },
  "Rajasthan Royals": {
    captain: "Riyan Parag",
    players: [
      { name: "Yashasvi Jaiswal", role: "Batsman", style: "Elegant striker", bat_rating: 90, bowl_rating: 0, weakness: "Spin early", form: 88 },
      { name: "Vaibhav Suryavanshi", role: "Batsman", style: "Young sensation", bat_rating: 86, bowl_rating: 0, weakness: "Inexperience", form: 89 },
      { name: "Riyan Parag", role: "Captain", style: "Young gun", bat_rating: 83, bowl_rating: 72, weakness: "Consistency", form: 70 },
      { name: "Dhruv Jurel", role: "WK-Batsman", style: "Middle-order", bat_rating: 80, bowl_rating: 0, weakness: "Spin", form: 65 },
      { name: "Donovan Ferreira", role: "Batsman", style: "Power hitter", bat_rating: 84, bowl_rating: 0, weakness: "Pace", form: 82 },
      { name: "Shimron Hetmyer", role: "Batsman", style: "Death hitter", bat_rating: 85, bowl_rating: 0, weakness: "Spin", form: 70 },
      { name: "Ravindra Jadeja", role: "All-rounder", style: "Elite fielder", bat_rating: 82, bowl_rating: 85, weakness: "Pace", form: 80 },
      { name: "Jofra Archer", role: "Bowler", style: "Express pace", bat_rating: 55, bowl_rating: 89, weakness: "Injury prone", form: 85 },
      { name: "Ravi Bishnoi", role: "Bowler", style: "Leg-spin wizard", bat_rating: 40, bowl_rating: 88, weakness: "Power hitters", form: 87 },
      { name: "Sandeep Sharma", role: "Bowler", style: "Swing bowler", bat_rating: 45, bowl_rating: 82, weakness: "Death", form: 70 }
    ]
  },
  "Chennai Super Kings": {
    captain: "Ruturaj Gaikwad",
    players: [
      { name: "Ruturaj Gaikwad", role: "Captain", style: "Elegant anchor", bat_rating: 89, bowl_rating: 0, weakness: "Pace", form: 75 },
      { name: "Sanju Samson", role: "WK-Batsman", style: "PowerPlay specialist", bat_rating: 91, bowl_rating: 0, weakness: "Spin", form: 85 },
      { name: "MS Dhoni", role: "WK-Batsman", style: "Finisher legend", bat_rating: 86, bowl_rating: 0, weakness: "Pace", form: 80 },
      { name: "Shivam Dube", role: "All-rounder", style: "Spin basher", bat_rating: 87, bowl_rating: 65, weakness: "Short pace", form: 78 },
      { name: "Ravindra Jadeja", role: "All-rounder", style: "Elite all-rounder", bat_rating: 83, bowl_rating: 86, weakness: "None", form: 82 },
      { name: "Noor Ahmad", role: "Bowler", style: "Mystery spinner", bat_rating: 35, bowl_rating: 87, weakness: "Inexperience", form: 84 },
      { name: "R. Ashwin", role: "All-rounder", style: "Tactical off-spin", bat_rating: 70, bowl_rating: 85, weakness: "Power hitters", form: 75 },
      { name: "Anshul Kamboj", role: "Bowler", style: "Fast bowler", bat_rating: 40, bowl_rating: 83, weakness: "Expensive", form: 78 },
      { name: "Khaleel Ahmed", role: "Bowler", style: "Left-arm swing", bat_rating: 35, bowl_rating: 84, weakness: "Death", form: 76 }
    ]
  },
  "Royal Challengers Bengaluru": {
    captain: "Rajat Patidar",
    players: [
      { name: "Rajat Patidar", role: "Captain", style: "Middle-order", bat_rating: 88, bowl_rating: 0, weakness: "Pace", form: 90 },
      { name: "Virat Kohli", role: "Batsman", style: "Evolved anchor", bat_rating: 93, bowl_rating: 0, weakness: "Leg-spin early", form: 85 },
      { name: "Phil Salt", role: "WK-Batsman", style: "Powerplay hitter", bat_rating: 87, bowl_rating: 0, weakness: "Spin", form: 82 },
      { name: "Liam Livingstone", role: "All-rounder", style: "Six-hitter", bat_rating: 86, bowl_rating: 75, weakness: "Inconsistent", form: 75 },
      { name: "Krunal Pandya", role: "All-rounder", style: "Economical", bat_rating: 75, bowl_rating: 82, weakness: "Power hitters", form: 78 },
      { name: "Tim David", role: "All-rounder", style: "Death finisher", bat_rating: 88, bowl_rating: 60, weakness: "Spin", form: 80 },
      { name: "Josh Hazlewood", role: "Bowler", style: "Channel specialist", bat_rating: 45, bowl_rating: 89, weakness: "None", form: 86 },
      { name: "Bhuvneshwar Kumar", role: "Bowler", style: "Swing master", bat_rating: 50, bowl_rating: 87, weakness: "Death", form: 82 }
    ]
  },
  "Punjab Kings": {
    captain: "Shreyas Iyer",
    players: [
      { name: "Shreyas Iyer", role: "Captain", style: "Aggressive", bat_rating: 90, bowl_rating: 0, weakness: "Short ball", form: 88 },
      { name: "Prabhsimran Singh", role: "WK-Batsman", style: "Attacking", bat_rating: 85, bowl_rating: 0, weakness: "Swing", form: 82 },
      { name: "Shashank Singh", role: "Batsman", style: "Finisher", bat_rating: 82, bowl_rating: 0, weakness: "Spin", form: 80 },
      { name: "Glenn Maxwell", role: "All-rounder", style: "Explosive", bat_rating: 87, bowl_rating: 78, weakness: "Spin", form: 70 },
      { name: "Marcus Stoinis", role: "All-rounder", style: "Power hitter", bat_rating: 86, bowl_rating: 76, weakness: "Pace", form: 78 },
      { name: "Arshdeep Singh", role: "Bowler", style: "Swing specialist", bat_rating: 40, bowl_rating: 88, weakness: "Death", form: 84 },
      { name: "Yuzvendra Chahal", role: "Bowler", style: "Leg-spin wizard", bat_rating: 35, bowl_rating: 89, weakness: "Power hitters", form: 86 },
      { name: "Lockie Ferguson", role: "Bowler", style: "Raw pace", bat_rating: 45, bowl_rating: 87, weakness: "Expensive", form: 80 }
    ]
  },
  "Gujarat Titans": {
    captain: "Shubman Gill",
    players: [
      { name: "Shubman Gill", role: "Captain", style: "Elegant anchor", bat_rating: 91, bowl_rating: 0, weakness: "Spin", form: 85 },
      { name: "Sai Sudharsan", role: "Batsman", style: "Consistent", bat_rating: 89, bowl_rating: 0, weakness: "Pace", form: 84 },
      { name: "Jos Buttler", role: "WK-Batsman", style: "Powerplay hitter", bat_rating: 92, bowl_rating: 0, weakness: "Spin early", form: 82 },
      { name: "Rashid Khan", role: "All-rounder", style: "Leg-spin wizard", bat_rating: 75, bowl_rating: 94, weakness: "None", form: 88 },
      { name: "Prasidh Krishna", role: "Bowler", style: "Purple Cap leader", bat_rating: 40, bowl_rating: 92, weakness: "Death", form: 94 },
      { name: "Mohammed Siraj", role: "Bowler", style: "Aggressive pace", bat_rating: 45, bowl_rating: 86, weakness: "Expensive", form: 78 }
    ]
  },
  "Delhi Capitals": {
    captain: "Axar Patel",
    players: [
      { name: "KL Rahul", role: "WK-Batsman", style: "Evolved anchor", bat_rating: 90, bowl_rating: 0, weakness: "Spin", form: 86 },
      { name: "Jake Fraser-McGurk", role: "Batsman", style: "Explosive", bat_rating: 85, bowl_rating: 0, weakness: "Inexperience", form: 82 },
      { name: "Axar Patel", role: "Captain", style: "Economical", bat_rating: 78, bowl_rating: 86, weakness: "Power hitters", form: 84 },
      { name: "Mitchell Starc", role: "Bowler", style: "Yorker specialist", bat_rating: 50, bowl_rating: 89, weakness: "Expensive", form: 80 },
      { name: "Kuldeep Yadav", role: "Bowler", style: "Wrist-spin", bat_rating: 35, bowl_rating: 87, weakness: "Power hitters", form: 82 }
    ]
  },
  "Kolkata Knight Riders": {
    captain: "Ajinkya Rahane",
    players: [
      { name: "Sunil Narine", role: "All-rounder", style: "Mystery spinner", bat_rating: 75, bowl_rating: 88, weakness: "Form", form: 70 },
      { name: "Andre Russell", role: "All-rounder", style: "Power hitter", bat_rating: 89, bowl_rating: 84, weakness: "Injury prone", form: 78 },
      { name: "Rinku Singh", role: "Batsman", style: "Ice-cool finisher", bat_rating: 88, bowl_rating: 0, weakness: "Pace", form: 80 },
      { name: "Varun Chakaravarthy", role: "Bowler", style: "Mystery spinner", bat_rating: 35, bowl_rating: 85, weakness: "Form", form: 68 }
    ]
  },
  "Lucknow Super Giants": {
    captain: "Rishabh Pant",
    players: [
      { name: "Rishabh Pant", role: "Captain", style: "Aggressive", bat_rating: 91, bowl_rating: 0, weakness: "Left-arm pace", form: 86 },
      { name: "Nicholas Pooran", role: "WK-Batsman", style: "Power hitter", bat_rating: 93, bowl_rating: 0, weakness: "Spin", form: 88 },
      { name: "David Miller", role: "Batsman", style: "Killer at death", bat_rating: 87, bowl_rating: 0, weakness: "Spin", form: 80 },
      { name: "Mitchell Marsh", role: "All-rounder", style: "Power hitter", bat_rating: 86, bowl_rating: 78, weakness: "Injury", form: 78 }
    ]
  },
  "Mumbai Indians": {
    captain: "Hardik Pandya",
    players: [
      { name: "Rohit Sharma", role: "Batsman", style: "Explosive starter", bat_rating: 89, bowl_rating: 0, weakness: "Spin", form: 75 },
      { name: "Suryakumar Yadav", role: "Batsman", style: "360° player", bat_rating: 94, bowl_rating: 0, weakness: "None", form: 82 },
      { name: "Hardik Pandya", role: "Captain", style: "Power hitter", bat_rating: 88, bowl_rating: 82, weakness: "Injury", form: 76 },
      { name: "Jasprit Bumrah", role: "Bowler", style: "Yorker king", bat_rating: 40, bowl_rating: 95, weakness: "None", form: 88 },
      { name: "Trent Boult", role: "Bowler", style: "Swing king", bat_rating: 45, bowl_rating: 89, weakness: "Death", form: 82 }
    ]
  }
};

// AI Simulation Engine
function simulateMatch(teamAPlayers, teamBPlayers) {
  function calculateTeamStrength(players) {
    const batting = players.reduce((sum, p) => sum + p.bat_rating, 0) / players.length;
    const bowling = players.reduce((sum, p) => sum + p.bowl_rating, 0) / players.length;
    const form = players.reduce((sum, p) => sum + p.form, 0) / players.length;
    return (batting * 0.4) + (bowling * 0.35) + (form * 0.25);
  }
  
  function getWeaknessPenalty(players, opponentPlayers) {
    let penalty = 0;
    for (const player of players) {
      const weakness = player.weakness || "";
      for (const opponent of opponentPlayers) {
        if (weakness === "Spin" && opponent.bowl_rating > 80) penalty += 5;
        else if (weakness === "Pace" && opponent.bowl_rating > 85) penalty += 5;
        else if (weakness === "Elite pace" && opponent.bowl_rating > 88) penalty += 10;
      }
    }
    return penalty;
  }
  
  const strengthA = calculateTeamStrength(teamAPlayers);
  const strengthB = calculateTeamStrength(teamBPlayers);
  const weaknessA = getWeaknessPenalty(teamAPlayers, teamBPlayers);
  const weaknessB = getWeaknessPenalty(teamBPlayers, teamAPlayers);
  
  const adjustedA = Math.max(0, strengthA - weaknessA / 100);
  const adjustedB = Math.max(0, strengthB - weaknessB / 100);
  
  let winsA = 0;
  let totalScoreA = 0;
  let totalScoreB = 0;
  
  // Monte Carlo: 10,000 simulations
  for (let i = 0; i < 10000; i++) {
    // Box-Muller transform for normal distribution
    const rand1 = Math.random();
    const rand2 = Math.random();
    const z0 = Math.sqrt(-2.0 * Math.log(rand1)) * Math.cos(2 * Math.PI * rand2);
    
    const scoreA = Math.max(80, 160 + (adjustedA * 0.5) + (z0 * 25));
    const scoreB = Math.max(80, 160 + (adjustedB * 0.5) + (z0 * 25));
    
    if (scoreA > scoreB) winsA++;
    totalScoreA += scoreA;
    totalScoreB += scoreB;
  }
  
  const winProbA = winsA / 10000;
  const avgScoreA = totalScoreA / 10000;
  const avgScoreB = totalScoreB / 10000;
  
  const bestPlayerA = teamAPlayers.reduce((best, p) => 
    (p.bat_rating + p.form) > (best.bat_rating + best.form) ? p : best
  );
  const bestPlayerB = teamBPlayers.reduce((best, p) => 
    (p.bat_rating + p.form) > (best.bat_rating + best.form) ? p : best
  );
  
  const margin = Math.abs(avgScoreA - avgScoreB);
  const result = avgScoreA > avgScoreB 
    ? `🏆 ${teamAPlayers[0].name.split(' ')[0]}'s team wins by ${Math.round(margin)} runs`
    : `🏆 ${teamBPlayers[0].name.split(' ')[0]}'s team wins by ${Math.round(margin)} runs`;
  
  return {
    team_a_win_percentage: Math.round(winProbA * 100 * 10) / 10,
    team_b_win_percentage: Math.round((1 - winProbA) * 100 * 10) / 10,
    team_a_expected_score: Math.round(avgScoreA),
    team_b_expected_score: Math.round(avgScoreB),
    result: result,
    key_player_a: bestPlayerA.name,
    key_player_b: bestPlayerB.name,
    confidence: Math.round(Math.abs(winProbA - 0.5) * 2 * 100 * 10) / 10
  };
}

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method === 'GET') {
    if (req.url === '/teams') {
      return res.status(200).json({ teams: Object.keys(TEAMS_DATABASE) });
    }
    
    if (req.url?.startsWith('/players')) {
      const teamName = decodeURIComponent(req.url.split('?team=')[1] || '');
      const team = TEAMS_DATABASE[teamName];
      if (team) {
        const playersList = team.players.map(p => `${p.name} (${p.bat_rating})`);
        return res.status(200).json({ players: playersList });
      }
      return res.status(404).json({ error: "Team not found" });
    }
  }
  
  if (req.method === 'POST' && req.url === '/predict') {
    const { team_a, team_b } = req.body;
    
    const teamAData = TEAMS_DATABASE[team_a];
    const teamBData = TEAMS_DATABASE[team_b];
    
    if (!teamAData || !teamBData) {
      return res.status(404).json({ error: "Team not found" });
    }
    
    const prediction = simulateMatch(teamAData.players, teamBData.players);
    
    return res.status(200).json({
      team_a: team_a,
      team_b: team_b,
      prediction: prediction
    });
  }
  
  return res.status(404).json({ error: "Not found" });
}