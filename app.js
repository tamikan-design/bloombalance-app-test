const plans = {
  exercise: [
    { id: 'ex1', title: 'Menopause Strength Reset', desc: '3 low-impact strength sessions each week to support muscle, energy, and confidence.', goal: 'Strength + energy' },
    { id: 'ex2', title: 'Joint-Friendly Pilates Flow', desc: 'Gentle movement for stiffness, posture, core support, and calm.', goal: 'Mobility + posture' },
    { id: 'ex3', title: 'Metabolism Walking Boost', desc: 'Simple walking intervals paired with mini bodyweight circuits.', goal: 'Fat loss + consistency' },
  ],
  diet: [
    { id: 'di1', title: 'High-Protein Hormone Balance', desc: 'Steady protein, fibre, and simple meals to support appetite and energy.', goal: 'Protein + fullness' },
    { id: 'di2', title: 'Anti-Inflammatory Reset', desc: 'Colorful, easy meals built around fish, legumes, greens, and whole foods.', goal: 'Reduce inflammation' },
    { id: 'di3', title: 'Budget-Friendly Gut Support', desc: 'Affordable meal structure with fibre, fermented foods, and easy prep.', goal: 'Gut health + budget' },
  ]
};

const state = {
  tab: 'home',
  profile: JSON.parse(localStorage.getItem('bb_profile') || 'null') || {
    name: 'Tamika',
    age: 44,
    primarySymptom: 'Poor sleep',
    goal: 'More energy',
    diet: 'Balanced',
    fitness: 'Beginner'
  },
  subscription: JSON.parse(localStorage.getItem('bb_subscription') || 'null') || {
    joined: true,
    trialDaysLeft: 7,
    exerciseUnlocked: true,
    dietUnlocked: true,
  },
  selected: JSON.parse(localStorage.getItem('bb_selected') || 'null') || {
    exercise: 'ex1',
    diet: 'di1'
  },
  symptoms: JSON.parse(localStorage.getItem('bb_symptoms') || 'null') || {
    sleep: 2,
    energy: 3,
    mood: 3,
    hotFlashes: 2,
    cravings: 3,
    notes: ''
  }
};

function persist() {
  localStorage.setItem('bb_profile', JSON.stringify(state.profile));
  localStorage.setItem('bb_subscription', JSON.stringify(state.subscription));
  localStorage.setItem('bb_selected', JSON.stringify(state.selected));
  localStorage.setItem('bb_symptoms', JSON.stringify(state.symptoms));
}

function getAiInsight() {
  const { sleep, energy, hotFlashes, cravings } = state.symptoms;
  const focus = [];
  if (sleep <= 2) focus.push('keep workouts shorter this week');
  if (energy <= 2) focus.push('increase protein at breakfast');
  if (hotFlashes >= 4) focus.push('prefer lower-intensity sessions and hydration');
  if (cravings >= 4) focus.push('use a high-fibre afternoon snack');
  const text = focus.length
    ? `This week, ${focus.join(', ')}.`
    : 'Your recent check-ins look steady. Keep building consistency with strength, sleep, and protein.';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function header() {
  return `
    <div class="header">
      <div class="brand">
        <div class="logo">B</div>
        <div>
          <h1 class="h1">BloomBalance</h1>
          <p class="sub">Chrome demo for quick testing</p>
        </div>
      </div>
    </div>`;
}

function homeView() {
  const ex = plans.exercise.find(p => p.id === state.selected.exercise);
  const di = plans.diet.find(p => p.id === state.selected.diet);
  return `
    <div class="content">
      <div class="card hero">
        <div class="eyebrow">Welcome back</div>
        <div class="title">${state.profile.name}, your plan is ready</div>
        <p class="sub">Built for women moving through perimenopause with more clarity, strength, and support.</p>
        <div class="row" style="margin-top:14px;">
          <button class="btn btn-primary" onclick="setTab('plans')">View Plans</button>
          <button class="btn btn-secondary" onclick="setTab('tracker')">Track Symptoms</button>
        </div>
      </div>

      <div class="row">
        <div class="metric"><span class="small">Trial left</span><strong>${state.subscription.trialDaysLeft}d</strong></div>
        <div class="metric"><span class="small">Monthly add-on</span><strong>$3</strong></div>
      </div>

      <div class="card">
        <div class="section-title"><h2>Today</h2><span class="tag">Demo mode</span></div>
        <div class="list">
          <div class="plan"><h3>Exercise</h3><p>${ex.title}</p><div class="small">${ex.goal}</div></div>
          <div class="plan"><h3>Nutrition</h3><p>${di.title}</p><div class="small">${di.goal}</div></div>
        </div>
      </div>

      <div class="card">
        <div class="section-title"><h2>AI insight</h2><span class="tag">Mocked</span></div>
        <p>${getAiInsight()}</p>
      </div>

      <div class="footer-space"></div>
    </div>`;
}

function plansView() {
  return `
    <div class="content">
      <div class="card">
        <div class="section-title"><h2>Exercise plans</h2><span class="tag badge">Unlocked</span></div>
        <div class="list">
          ${plans.exercise.map(p => `
            <div class="plan">
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
              <div class="row">
                <div class="tag">${p.goal}</div>
                <button class="btn ${state.selected.exercise === p.id ? 'btn-secondary' : 'btn-primary'}" onclick="choosePlan('exercise','${p.id}')">${state.selected.exercise === p.id ? 'Selected' : 'Choose for $3/mo'}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="section-title"><h2>Diet plans</h2><span class="tag badge">Unlocked</span></div>
        <div class="list">
          ${plans.diet.map(p => `
            <div class="plan">
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
              <div class="row">
                <div class="tag">${p.goal}</div>
                <button class="btn ${state.selected.diet === p.id ? 'btn-secondary' : 'btn-primary'}" onclick="choosePlan('diet','${p.id}')">${state.selected.diet === p.id ? 'Selected' : 'Choose for $3/mo'}</button>
              </div>
            </div>`).join('')}
        </div>
        <div class="notice">Buttons are mocked for browser testing. No real purchases run in this Chrome version.</div>
      </div>
      <div class="footer-space"></div>
    </div>`;
}

function trackerView() {
  return `
    <div class="content">
      <div class="card">
        <div class="section-title"><h2>Daily symptom tracker</h2><span class="tag">1–5 scale</span></div>
        <div class="grid-2">
          ${slider('sleep', 'Sleep quality', state.symptoms.sleep)}
          ${slider('energy', 'Energy', state.symptoms.energy)}
          ${slider('mood', 'Mood', state.symptoms.mood)}
          ${slider('cravings', 'Cravings', state.symptoms.cravings)}
        </div>
        <div class="form-group" style="margin-top:12px;">
          <p class="label">Hot flashes</p>
          <input class="input" type="number" min="0" max="5" value="${state.symptoms.hotFlashes}" onchange="updateSymptom('hotFlashes', this.value)" />
        </div>
        <div class="form-group">
          <p class="label">Notes</p>
          <textarea class="textarea" rows="4" onchange="updateSymptom('notes', this.value)">${state.symptoms.notes || ''}</textarea>
        </div>
        <button class="btn btn-primary" onclick="saveTracker()">Save today’s check-in</button>
      </div>

      <div class="row">
        <div class="kpi"><span class="small">Sleep</span><strong>${state.symptoms.sleep}/5</strong></div>
        <div class="kpi"><span class="small">Energy</span><strong>${state.symptoms.energy}/5</strong></div>
      </div>
      <div class="card">
        <div class="section-title"><h2>Suggested focus</h2><span class="tag">Smart tip</span></div>
        <p>${getAiInsight()}</p>
      </div>
      <div class="footer-space"></div>
    </div>`;
}

function slider(key, label, value) {
  return `
    <div class="form-group">
      <p class="label">${label}</p>
      <input class="input" type="range" min="1" max="5" value="${value}" oninput="updateSymptom('${key}', this.value); liveRender()" />
      <div class="small">Current: ${value}</div>
    </div>`;
}

function profileView() {
  return `
    <div class="content">
      <div class="card">
        <div class="section-title"><h2>Your profile</h2><span class="tag">Editable</span></div>
        <div class="form-group">
          <p class="label">Name</p>
          <input class="input" value="${state.profile.name}" onchange="updateProfile('name', this.value)" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <p class="label">Age</p>
            <input class="input" type="number" value="${state.profile.age}" onchange="updateProfile('age', this.value)" />
          </div>
          <div class="form-group">
            <p class="label">Fitness level</p>
            <select class="select" onchange="updateProfile('fitness', this.value)">
              ${['Beginner','Intermediate','Advanced'].map(v => `<option ${state.profile.fitness===v?'selected':''}>${v}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <p class="label">Primary symptom</p>
          <select class="select" onchange="updateProfile('primarySymptom', this.value)">
            ${['Poor sleep','Fatigue','Hot flashes','Belly fat','Anxiety','Brain fog'].map(v => `<option ${state.profile.primarySymptom===v?'selected':''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <p class="label">Main goal</p>
          <select class="select" onchange="updateProfile('goal', this.value)">
            ${['More energy','Fat loss','Better sleep','Less stress','More strength'].map(v => `<option ${state.profile.goal===v?'selected':''}>${v}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <p class="label">Diet preference</p>
          <select class="select" onchange="updateProfile('diet', this.value)">
            ${['Balanced','High protein','Mediterranean','Vegetarian'].map(v => `<option ${state.profile.diet===v?'selected':''}>${v}</option>`).join('')}
          </select>
        </div>
        <button class="btn btn-primary" onclick="saveProfile()">Save profile</button>
      </div>

      <div class="card">
        <div class="section-title"><h2>Mock billing</h2><span class="tag">Browser only</span></div>
        <p><strong>$5</strong> joining fee with a <strong>7-day free trial</strong>.</p>
        <p>Monthly plan add-ons are shown at <strong>$3</strong> each for exercise and diet.</p>
        <div class="row">
          <button class="btn btn-secondary" onclick="resetDemo()">Reset demo</button>
          <button class="btn btn-primary" onclick="decreaseTrial()">Use 1 trial day</button>
        </div>
      </div>
      <div class="footer-space"></div>
    </div>`;
}

function nav() {
  const items = [
    ['home', 'Home'],
    ['plans', 'Plans'],
    ['tracker', 'Tracker'],
    ['profile', 'Profile'],
  ];
  return `<div class="nav">${items.map(([id, label]) => `<button class="${state.tab===id?'active':''}" onclick="setTab('${id}')">${label}</button>`).join('')}</div>`;
}

function render() {
  const view = state.tab === 'home' ? homeView()
    : state.tab === 'plans' ? plansView()
    : state.tab === 'tracker' ? trackerView()
    : profileView();
  document.getElementById('app').innerHTML = `<div class="shell">${header()}${view}${nav()}</div>`;
}

function liveRender(){ persist(); render(); }
function setTab(tab) { state.tab = tab; render(); }
function choosePlan(type, id) { state.selected[type] = id; persist(); render(); }
function updateSymptom(key, value) { state.symptoms[key] = typeof state.symptoms[key] === 'number' ? Number(value) : value; persist(); }
function updateProfile(key, value) { state.profile[key] = key === 'age' ? Number(value) : value; persist(); }
function saveTracker() { persist(); alert('Today’s symptom check-in was saved in Chrome demo mode.'); render(); }
function saveProfile() { persist(); alert('Profile saved.'); render(); }
function decreaseTrial() { state.subscription.trialDaysLeft = Math.max(0, state.subscription.trialDaysLeft - 1); persist(); render(); }
function resetDemo() {
  localStorage.removeItem('bb_profile');
  localStorage.removeItem('bb_subscription');
  localStorage.removeItem('bb_selected');
  localStorage.removeItem('bb_symptoms');
  location.reload();
}
window.setTab = setTab;
window.choosePlan = choosePlan;
window.updateSymptom = updateSymptom;
window.updateProfile = updateProfile;
window.saveTracker = saveTracker;
window.saveProfile = saveProfile;
window.resetDemo = resetDemo;
window.decreaseTrial = decreaseTrial;
window.liveRender = liveRender;
render();
