import './style.css';

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Materials Data
const materials = {
  wood: [
    { name: 'Birch Plywood', specs: '3mm, 6mm, 9mm, 12mm', color: '#c5a987' },
    { name: 'MDF', specs: '3mm, 6mm, 9mm, 15mm', color: '#bba27a' },
    { name: 'Walnut Solid Wood', specs: 'Custom Thickness', color: '#5c4033' },
    { name: 'Oak Veneer', specs: '3mm, 5mm', color: '#885e3c' },
  ],
  acrylic: [
    { name: 'Clear Solid', specs: '2mm, 3mm, 5mm, 10mm', color: 'rgba(255,255,255,0.2)' },
    { name: 'Matte Black', specs: '3mm, 5mm', color: '#111' },
    { name: 'Neon Green', specs: '3mm', color: '#39ff14' },
    { name: 'Opaque White', specs: '2mm, 3mm, 5mm', color: '#f5f5f5' }
  ],
  metal: [
    { name: 'Aluminum', specs: '1mm, 2mm, 3mm', color: '#d3d3d3' },
    { name: 'Brass', specs: '1mm, 2mm', color: '#b5a642' },
    { name: 'Stainless Steel', specs: '0.5mm, 1mm', color: '#e0e6ed' }
  ],
  glass: [
    { name: 'Clear Glass', specs: 'Engraving Only', color: 'rgba(200,230,255,0.1)' },
    { name: 'Mirror', specs: 'Engraving Only', color: 'linear-gradient(45deg, #eee, #aaa)' }
  ]
};

// Render Materials
const materialGrid = document.getElementById('material-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderMaterials(category) {
  const data = materials[category] || [];
  materialGrid.innerHTML = data.map(mat => `
    <div class="mat-item">
      <div class="swatch" style="background: ${mat.color}; border: ${mat.color.includes('rgba') || mat.color.includes('gradient') ? '1px solid var(--border)' : 'none'}"></div>
      <h4>${mat.name}</h4>
      <p>${mat.specs}</p>
    </div>
  `).join('');
}

// Initial Materials Render
renderMaterials('wood');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMaterials(btn.dataset.filter);
  });
});

// Multi-step Form Logic
let currentStep = 1;
window.nextStep = (step) => {
  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
  document.getElementById(`step-${step}`).classList.add('active');

  document.querySelectorAll('.step-progress .step').forEach(el => {
    if (parseInt(el.dataset.step) <= step) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
};

window.prevStep = (step) => {
  window.nextStep(step);
};

window.submitForm = () => {
  // Simulate n8n webhook submission & Cloud Drive organization
  const emailInput = document.querySelector('input[name="email"]');
  if (!emailInput.value) {
    alert("Please enter your contact email.");
    return;
  }

  document.querySelectorAll('.form-step').forEach(el => el.classList.remove('active'));
  document.getElementById('step-success').classList.add('active');

  console.log("Form data sent to webhook payload...");
  const formValues = {
    service: document.querySelector('input[name="service"]:checked')?.value,
    material: document.querySelector('select[name="material_type"]')?.value,
    thickness: document.querySelector('input[name="thickness"]')?.value,
    cadFile: document.querySelector('input[name="cad_file"]')?.files[0]?.name,
    company: document.querySelector('input[name="company"]')?.value,
    email: emailInput.value,
    notes: document.querySelector('textarea[name="notes"]')?.value,
  };
  console.log("Payload:", formValues);
};

window.resetForm = () => {
  document.querySelector('input[name="company"]').value = '';
  document.querySelector('input[name="email"]').value = '';
  document.querySelector('textarea[name="notes"]').value = '';
  document.querySelector('input[name="thickness"]').value = '';
  document.getElementById('cad_file').value = '';
  document.getElementById('file-name').innerText = '';
  window.nextStep(1);
};


// Portfolio Modal Logic
const portfolioData = {
  cnc: {
    title: 'CNC Routing',
    desc: 'Precision cuts and 3D carves on dense materials. Smooth edge finishes perfect for large-scale interior structures or detailed signage.',
    images: [
      'https://images.unsplash.com/photo-1565439389148-18eaf3ba49df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1621905252876-b5167bc0ea9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  laser: {
    title: 'Laser Processing',
    desc: 'Intricate details on acrylic, paper, and cylindrical objects. We utilize both CO2 and Fiber lasers for multi-material capabilities.',
    images: [
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620023423714-38c201d4aab7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  uv: {
    title: 'UV Flatbed Printing',
    desc: 'High-resolution full color printing directly onto flat surfaces up to 50mm thick with spot varnish options.',
    images: [
      'https://images.unsplash.com/photo-1605330386760-478aa650c8fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600109919530-58992ad81b5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  }
};

window.openPortfolio = (type) => {
  const data = portfolioData[type];
  if (!data) return;

  const content = document.getElementById('portfolio-content');
  content.innerHTML = `
    <div class="modal-header">
      <h2>${data.title}</h2>
      <p>${data.desc}</p>
    </div>
    <div class="modal-gallery">
      ${data.images.map(img => `<img src="${img}" alt="Portfolio entry" loading="lazy">`).join('')}
    </div>
  `;
  document.getElementById('portfolio-modal').classList.add('visible');
  document.body.style.overflow = 'hidden';
};

window.closePortfolio = () => {
  document.getElementById('portfolio-modal').classList.remove('visible');
  document.body.style.overflow = 'auto';
};

// Close modal on outside click
document.getElementById('portfolio-modal').addEventListener('click', (e) => {
  if (e.target.id === 'portfolio-modal') {
    window.closePortfolio();
  }
});
