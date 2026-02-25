import './style.css'

document.querySelector('#app').innerHTML = `
  <main>
    <!-- Hero Section -->
    <section id="hero" class="hero">
      <div class="hero-bg"></div>
      <div class="hero-grid"></div>
      <div class="container hero-content">
        <span class="hero-badge">Industrial Excellence</span>
        <h1 class="hero-title">PRECISION<br>MEETS <span>POWER</span></h1>
        <p class="hero-subtitle">최고의 기술력으로 완성하는 완벽한 가공.<br>레이저 커팅, CNC 조각, 채널 밴딩의 새로운 기준을 제시합니다.</p>
        <div class="hero-cta">
          <a href="#products" class="btn btn-primary">장비 보기</a>
          <a href="#inquiry" class="btn btn-secondary">견적 문의</a>
        </div>
      </div>
    </section>

    <!-- Core Products Section -->
    <section id="products" class="section products">
      <div class="container">
        <div class="section-title">
          <h2>Core Products</h2>
          <p>산업 현장에 최적화된 고정밀 장비 라인업</p>
        </div>
        
        <div class="products-grid">
          <!-- Product Card 1 -->
          <div class="product-card">
            <div class="product-image-wrapper">
              <div class="product-glow"></div>
              <!-- Placeholder for actual machine image -->
              <div class="placeholder-img">LASER CUTTING</div>
            </div>
            <div class="product-content">
              <h3>레이저 커팅기</h3>
              <p>아크릴, MDF 등 비금속 소재의 정밀한 가공을 위한 고성능 레이저 시스템</p>
              <ul class="product-specs">
                <li><span class="icon">⛶</span> 작업영역: 1300 x 2500mm</li>
                <li><span class="icon">⚡</span> 출력: 150W / 300W</li>
                <li><span class="icon">🎯</span> 정밀도: ±0.05mm</li>
              </ul>
              <div class="product-actions">
                <button class="btn btn-secondary btn-sm" onclick="showProductDetails('laser')">상세 스펙</button>
                <button class="btn btn-primary btn-sm btn-icon">동영상 보기 <span>▶</span></button>
              </div>
            </div>
          </div>

          <!-- Product Card 2 -->
          <div class="product-card">
            <div class="product-image-wrapper">
              <div class="product-glow" style="--glow-color: var(--color-accent-orange)"></div>
              <div class="placeholder-img">CNC ROUTER</div>
            </div>
            <div class="product-content">
              <h3>CNC 조각기</h3>
              <p>목재, 수지, 알루미늄 등 다양한 소재의 강력하고 정밀한 라우팅 가공</p>
              <ul class="product-specs">
                <li><span class="icon">⛶</span> 작업영역: 1212 / 1325</li>
                <li><span class="icon">⚙️</span> 스핀들: 3.5kW ~ 9.0kW AC</li>
                <li><span class="icon">🔄</span> ATC: 자동 툴 체인지 지원</li>
              </ul>
              <div class="product-actions">
                <button class="btn btn-secondary btn-sm" onclick="showProductDetails('cnc')">상세 스펙</button>
                <button class="btn btn-primary btn-sm btn-icon" style="background:var(--color-accent-orange);">동영상 보기 <span>▶</span></button>
              </div>
            </div>
          </div>

          <!-- Product Card 3 -->
          <div class="product-card">
            <div class="product-image-wrapper">
              <div class="product-glow"></div>
              <div class="placeholder-img">CHANNEL BENDER</div>
            </div>
            <div class="product-content">
              <h3>채널 밴딩기</h3>
              <p>입체 문자 간판 제작을 위한 알루미늄 및 스테인리스 자동 밴딩 시스템</p>
              <ul class="product-specs">
                <li><span class="icon">📏</span> 가공폭: 20 ~ 130mm</li>
                <li><span class="icon">📐</span> V-커팅: 내/외부 양면 커팅</li>
                <li><span class="icon">⚡</span> 속도: Max 20m/min</li>
              </ul>
              <div class="product-actions">
                <button class="btn btn-secondary btn-sm" onclick="showProductDetails('bender')">상세 스펙</button>
                <button class="btn btn-primary btn-sm btn-icon">동영상 보기 <span>▶</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Hidden Product Detail Modal Area (Prepared for next task) -->
      <div id="product-detail-modal" class="modal-overlay hidden">
        <div class="modal-content">
          <button class="close-modal" onclick="closeProductDetails()">×</button>
          <div id="modal-body-content"></div>
        </div>
      </div>
    </section>

    <!-- Inquiry System Section -->
    <section id="inquiry" class="section inquiry">
      <div class="container">
        <div class="section-title">
          <h2>Smart Inquiry</h2>
          <p>빠르고 정확한 고객 맞춤형 지원 시스템</p>
        </div>
        
        <div class="inquiry-system">
          <div class="inquiry-tabs">
            <button class="tab-btn active" onclick="switchTab('quote')">견적 문의</button>
            <button class="tab-btn" onclick="switchTab('as')">A/S 접수</button>
            <button class="tab-btn" onclick="switchTab('used')">중고 장비 매매</button>
          </div>
          
          <div class="inquiry-content">
            <!-- Quote Form -->
            <form id="form-quote" class="inquiry-form active" onsubmit="event.preventDefault(); alert('견적 문의가 접수되었습니다.');">
              <div class="form-group">
                <label>관심 장비</label>
                <select required>
                  <option value="">장비를 선택하세요</option>
                  <option value="laser">레이저 커팅기</option>
                  <option value="cnc">CNC 조각기</option>
                  <option value="bender">채널 밴딩기</option>
                  <option value="other">기타</option>
                </select>
              </div>
              <div class="form-group">
                <label>회사명 / 담당자</label>
                <input type="text" placeholder="예: 호원산업 / 김대리" required>
              </div>
              <div class="form-group">
                <label>연락처</label>
                <input type="tel" placeholder="010-0000-0000" required>
              </div>
              <div class="form-group">
                <label>문의 내용</label>
                <textarea rows="4" placeholder="가공하실 소재와 두께, 원하시는 작업 크기 등을 적어주시면 더 정확한 상담이 가능합니다." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">견적 요청하기</button>
            </form>

            <!-- A/S Form -->
            <form id="form-as" class="inquiry-form" onsubmit="event.preventDefault(); alert('A/S 접수가 완료되었습니다.');">
              <div class="form-group">
                <label>보유 장비 모델명</label>
                <input type="text" placeholder="장비 측면의 명판을 확인해주세요" required>
              </div>
              <div class="form-group">
                <label>회사명 / 담당자</label>
                <input type="text" required>
              </div>
              <div class="form-group">
                <label>연락처</label>
                <input type="tel" required>
              </div>
              <div class="form-group">
                <label>증상 설명</label>
                <textarea rows="4" placeholder="발생하는 에러 코드나 증상을 상세히 적어주세요." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%; background: var(--color-accent-orange); color: #fff;">A/S 접수하기</button>
            </form>

            <!-- Used Form -->
            <form id="form-used" class="inquiry-form" onsubmit="event.preventDefault(); alert('중고 매매 문의가 접수되었습니다.');">
              <div class="form-group" style="flex-direction: row; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                <label style="margin: 0;"><input type="radio" name="used_type" value="buy" checked> 구매 희망</label>
                <label style="margin: 0;"><input type="radio" name="used_type" value="sell"> 판매 희망</label>
              </div>
              <div class="form-group">
                <label>장비 종류</label>
                <input type="text" placeholder="예: 1325 사이즈 CNC 조각기" required>
              </div>
              <div class="form-group">
                <label>연락처</label>
                <input type="tel" required>
              </div>
              <div class="form-group">
                <label>상세 내용</label>
                <textarea rows="4" placeholder="원하시는 예산이나 장비의 연식 등 상세 조건을 적어주세요." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">문의 접수하기</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
`

// Product Data
const productData = {
  laser: {
    title: '고성능 레이저 커팅기 시스템',
    description: '비금속 소재(아크릴, MDF, 가죽 등)의 고정밀 절단 및 마킹에 최적화된 혼합형 레이저 장비입니다. 오토 포커스 기능을 지원하여 작업 효율성을 극대화합니다.',
    videoSrc: 'https://www.w3schools.com/html/mov_bbb.mp4',
    manualLink: '#download-laser-manual',
    specs: [
      { label: '작업영역', value: '1300 x 2500 mm' },
      { label: '레이저 출력', value: '150W / 300W CO2' },
      { label: '가공 속도', value: '최대 60,000 mm/min' },
      { label: '위치 정밀도', value: '±0.05 mm / ±0.01 mm (반복)' },
      { label: '구동 방식', value: '서보 모터 / 리니어 가이드' }
    ]
  },
  cnc: {
    title: '멀티 헤드 CNC 조각기',
    description: '목재, 아크릴, 수지, 알루미늄 등 다양한 소재의 2D/3D 입체 가공을 지원합니다. 견고한 프레임과 강력한 스핀들로 오차 없는 결과물을 보장합니다.',
    videoSrc: 'https://www.w3schools.com/html/mov_bbb.mp4',
    manualLink: '#download-cnc-manual',
    specs: [
      { label: '작업영역', value: '1300 x 2500 mm (1325 기본형)' },
      { label: '스핀들 파워', value: '3.5kW ~ 9.0kW AC 공냉식/수냉식' },
      { label: '최대 이동 속도', value: '45,000 mm/min' },
      { label: 'ATC (옵션)', value: '진선형 8~12 툴 체인저' },
      { label: '제어 시스템', value: 'DSP / Mach3 / Syntec' }
    ]
  },
  bender: {
    title: '스마트 채널 밴딩기',
    description: '입체 문자 간판(채널 간판) 제작 속도를 혁신적으로 높여주는 전자동 밴딩 시스템입니다. 알루미늄부터 갤브, 스테인리스까지 완벽하게 소화합니다.',
    videoSrc: 'https://www.w3schools.com/html/mov_bbb.mp4',
    manualLink: '#download-bender-manual',
    specs: [
      { label: '가공 가능 높이', value: '20 ~ 130 mm (옵션 적용 시 최대 200mm)' },
      { label: '가공 소재 두께', value: '알루미늄: 0.3~1.2mm / 스텐: 0.3~0.8mm' },
      { label: 'V-커팅 기능', value: '자동 V-커팅 지원 (내/외부 독립 제어)' },
      { label: '급지 방식', value: '정밀 서보 롤러 급지' }
    ]
  }
}

// Modal Logic
window.showProductDetails = (productId) => {
  const data = productData[productId];
  if (!data) return;

  const modalBody = document.getElementById('modal-body-content');

  let specsHtml = data.specs.map(spec =>
    `<tr><th>${spec.label}</th><td>${spec.value}</td></tr>`
  ).join('');

  modalBody.innerHTML = `
    <h2 style="margin-bottom: 1rem; color: var(--color-accent-blue);">${data.title}</h2>
    <p style="margin-bottom: 2rem; color: var(--color-text-secondary);">${data.description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
      <div>
        <h3 style="margin-bottom: 1rem; font-size: 1.1rem;">동영상 시연</h3>
        <video controls style="width: 100%; border-radius: 8px; border: 1px solid var(--color-border); aspect-ratio: 16/9; background: #000;">
          <source src="${data.videoSrc}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </div>
      
      <div>
        <h3 style="margin-bottom: 1rem; font-size: 1.1rem;">상세 제원</h3>
        <table style="width: 100%; border-collapse: collapse; text-align: left; margin-bottom: 2rem;">
          <tbody style="border-top: 1px solid var(--color-border);">
            ${specsHtml.replace(/<th>/g, '<th style="padding: 0.75rem; border-bottom: 1px solid var(--color-border); color: var(--color-text-secondary); font-weight: 500;">').replace(/<td>/g, '<td style="padding: 0.75rem; border-bottom: 1px solid var(--color-border);">')}
          </tbody>
        </table>
        
        <a href="${data.manualLink}" class="btn btn-primary" style="width: 100%;" onclick="alert('Demo: Downloading Technical Manual PDF...')">기술 매뉴얼 다운로드 (PDF)</a>
      </div>
    </div>
  `;

  document.getElementById('product-detail-modal').classList.remove('hidden');
};

window.closeProductDetails = () => {
  document.getElementById('product-detail-modal').classList.add('hidden');
  const modalBody = document.getElementById('modal-body-content');
  // Stop video if playing
  const video = modalBody.querySelector('video');
  if (video) video.pause();
};

document.getElementById('product-detail-modal').addEventListener('click', (e) => {
  if (e.target.id === 'product-detail-modal') {
    closeProductDetails();
  }
});

// Inquiry Form Tabs
window.switchTab = (tabId) => {
  // Update buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');

  // Update forms
  document.querySelectorAll('.inquiry-form').forEach(form => {
    form.classList.remove('active');
  });
  document.getElementById(`form-${tabId}`).classList.add('active');
};
