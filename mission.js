const missionVisionData = [
  {
    title: 'Our Vision',
    desc: 'To be a globally recognized institution committed to excellence in education, research, and innovation.',
    icon: 'https://cdn-icons-png.flaticon.com/512/2904/2904516.png'
  },
  {
    title: 'Our Mission',
    desc: 'To provide quality education and promote ethical values, entrepreneurship, and lifelong learning through innovation and collaboration.',
    icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
  }
];

const grid = document.querySelector('.values-grid');

missionVisionData.forEach(item => {
  const card = document.createElement('div');
  card.className = 'value-card';
  card.innerHTML = `
    <img src="${item.icon}" alt="${item.title} icon">
    <h3>${item.title}</h3>
    <p>${item.desc}</p>
  `;
  grid.appendChild(card);
});
