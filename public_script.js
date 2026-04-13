const API_URL = '';

async function loadTeams() {
    try {
        const response = await fetch('/api/teams');
        const data = await response.json();
        
        const teamASelect = document.getElementById('teamA');
        const teamBSelect = document.getElementById('teamB');
        
        data.teams.forEach(team => {
            const optionA = document.createElement('option');
            optionA.value = team;
            optionA.textContent = team;
            teamASelect.appendChild(optionA);
            
            const optionB = document.createElement('option');
            optionB.value = team;
            optionB.textContent = team;
            teamBSelect.appendChild(optionB);
        });
    } catch (error) {
        console.error('Error loading teams:', error);
        document.getElementById('playersA').innerHTML = '<div style="color:red;">Failed to load teams. Refresh page.</div>';
    }
}

async function loadPlayers(teamName, containerId) {
    if (!teamName) {
        document.getElementById(containerId).innerHTML = '';
        return;
    }
    
    try {
        const response = await fetch(`/api/players?team=${encodeURIComponent(teamName)}`);
        const data = await response.json();
        
        const container = document.getElementById(containerId);
        if (data.players && data.players.length > 0) {
            container.innerHTML = data.players.map(p => {
                const [name, rating] = p.split(' (');
                return `<div class="player-item">
                            <span class="player-name">${name}</span>
                            <span class="player-rating">⭐ ${rating.replace(')', '')}</span>
                        </div>`;
            }).join('');
        } else {
            container.innerHTML = '<div style="color:#888; text-align:center; padding:10px;">No players found</div>';
        }
    } catch (error) {
        console.error('Error loading players:', error);
        document.getElementById(containerId).innerHTML = '<div style="color:red;">Error loading players</div>';
    }
}

async function predict() {
    const teamA = document.getElementById('teamA').value;
    const teamB = document.getElementById('teamB').value;
    
    if (!teamA || !teamB) {
        alert('Please select both teams');
        return;
    }
    
    if (teamA === teamB) {
        alert('Please select two different teams');
        return;
    }
    
    const predictBtn = document.getElementById('predictBtn');
    const originalText = predictBtn.textContent;
    predictBtn.disabled = true;
    predictBtn.textContent = '🤖 SIMULATING 10,000 MATCHES...';
    
    try {
        const response = await fetch('/api/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ team_a: teamA, team_b: teamB })
        });
        
        const data = await response.json();
        
        if (data.error) {
            alert(data.error);
            return;
        }
        
        displayResult(data, teamA, teamB);
    } catch (error) {
        console.error('Prediction error:', error);
        alert('Prediction failed. Please check your connection and try again.');
    } finally {
        predictBtn.disabled = false;
        predictBtn.textContent = originalText;
    }
}

function displayResult(data, teamA, teamB) {
    const pred = data.prediction;
    const resultDiv = document.getElementById('result');
    const contentDiv = document.getElementById('predictionContent');
    
    contentDiv.innerHTML = `
        <div class="win-percentage">
            <div class="team-a-percent">
                <div class="percentage">${pred.team_a_win_percentage}%</div>
                <div style="font-size:13px; font-weight:500;">${teamA}</div>
            </div>
            <div class="team-b-percent">
                <div class="percentage">${pred.team_b_win_percentage}%</div>
                <div style="font-size:13px; font-weight:500;">${teamB}</div>
            </div>
        </div>
        
        <div class="scores">
            <div class="score-card">
                <div class="score-number">${pred.team_a_expected_score}</div>
                <div style="font-size:11px; color:#aaa;">Expected Score</div>
            </div>
            <div class="score-card">
                <div class="score-number">${pred.team_b_expected_score}</div>
                <div style="font-size:11px; color:#aaa;">Expected Score</div>
            </div>
        </div>
        
        <div class="result-text">${pred.result}</div>
        
        <div class="key-players">
            <div>🔥 ${pred.key_player_a}</div>
            <div>🔥 ${pred.key_player_b}</div>
        </div>
        
        <div class="confidence">🎯 AI Confidence: ${pred.confidence}%</div>
        <div style="text-align:center; font-size:9px; margin-top:12px; color:#555;">⚡ Based on 10,000 Monte Carlo simulations</div>
    `;
    
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Event listeners
document.getElementById('teamA').addEventListener('change', (e) => {
    loadPlayers(e.target.value, 'playersA');
});

document.getElementById('teamB').addEventListener('change', (e) => {
    loadPlayers(e.target.value, 'playersB');
});

document.getElementById('predictBtn').addEventListener('click', predict);

// Initialize
loadTeams();