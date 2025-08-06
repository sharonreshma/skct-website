const coreValues = [
  { 
    title: 'Excellence', 
    desc: 'Strive for high-quality outcomes and continuous improvement.', 
    img: 'https://img.icons8.com/color/96/medal.png' 
  },
  { 
    title: 'Teamwork', 
    desc: 'Collaborate and support others across the community.', 
    img: 'https://img.icons8.com/color/96/teamwork.png' 
  },
  { 
    title: 'Ethics & Integrity', 
    desc: 'Act with honesty, responsibility, and fairness.', 
    img: 'https://img.icons8.com/color/96/law.png' 
  },
  { 
    title: 'Entrepreneurship', 
    desc: 'Encourage innovation and self-driven initiatives.', 
    img: 'https://img.icons8.com/color/96/rocket--v1.png' 
  },
  { 
    title: 'Positivity', 
    desc: 'Foster an optimistic and empowering culture.', 
    img: 'https://img.icons8.com/color/96/smiling.png' 
  },
  { 
    title: 'Authenticity', 
    desc: 'Be genuine, transparent, and true to oneself.', 
    img: 'https://img.icons8.com/color/96/checked--v1.png' 
  },
  { 
    title: 'Community', 
    desc: 'Serve society with purpose and social concern.', 
    img: 'https://img.icons8.com/color/96/conference-call.png' 
  },
  { 
    title: 'Autonomy', 
    desc: 'Promote independence and responsible decision-making.', 
    img: 'https://img.icons8.com/color/96/selfie.png' 
  }
];

const grid = document.querySelector('.values-grid');

coreValues.forEach(val => {
  const card = document.createElement('div');
  card.className = 'value-card';
  card.innerHTML = `
    <img src="${val.img}" alt="${val.title}" />
    <h3>${val.title}</h3>
    <p>${val.desc}</p>
  `;
  grid.appendChild(card);
});
