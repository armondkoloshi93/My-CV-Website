import * as THREE from 'three';

function configureTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createPrimaryMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d')!;

  // Editor background
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 1024, 576);

  // Top window bar
  ctx.fillStyle = '#222126';
  ctx.fillRect(0, 0, 1024, 38);
  const dotColors = ['#e05d44', '#dfb317', '#4c9f70'];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 19, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#a19d94';
  ctx.font = '500 14px monospace';
  ctx.fillText('metapool-ui / src / components / PoolShowcase.tsx', 110, 24);

  // Sidebar explorer
  ctx.fillStyle = '#141416';
  ctx.fillRect(0, 38, 185, 538);
  ctx.fillStyle = '#323036';
  ctx.fillRect(184, 38, 1, 538);

  const files = [
    'EXPLORER',
    '  src/',
    '   App.tsx',
    '   PoolShowcase.tsx',
    '   AdminPanel.tsx',
    '  sql/',
    '   segments.sql',
    '  odoo/',
    '   modules.py',
  ];
  files.forEach((f, idx) => {
    ctx.fillStyle = idx === 0 ? '#7c7870' : idx === 3 ? '#f3efe6' : '#9c968c';
    ctx.font = idx === 0 ? '600 12px monospace' : '13px monospace';
    ctx.fillText(f, 16, 72 + idx * 28);
  });

  // Code pane
  const codeLines: Array<[string, string]> = [
    ["import { useEffect, useState } from 'react';", '#d98c5f'],
    ['', '#fff'],
    ['export function PoolShowcase() {', '#8abeb7'],
    ['  const [projects, setProjects] = useState([]);', '#dcd7cc'],
    ['', '#fff'],
    ['  useEffect(() => {', '#b5bd68'],
    ['    fetch("/api/projects?view=featured")', '#f0c674'],
    ['      .then((res) => res.json())', '#dcd7cc'],
    ['      .then(setProjects);', '#dcd7cc'],
    ['  }, []);', '#b5bd68'],
    ['', '#fff'],
    ['  return (', '#8abeb7'],
    ['    <section className="grid-layout">', '#c94a29'],
    ['      {projects.map((item) => (', '#dcd7cc'],
    ['        <ProjectCard key={item.id} {...item} />', '#81a2be'],
    ['      ))}', '#dcd7cc'],
    ['    </section>', '#c94a29'],
    ['  );', '#8abeb7'],
    ['}', '#8abeb7'],
  ];

  codeLines.forEach(([line, color], idx) => {
    ctx.fillStyle = '#524f49';
    ctx.font = '13px monospace';
    ctx.fillText(String(idx + 1).padStart(2, ' '), 200, 76 + idx * 24);
    ctx.fillStyle = color;
    ctx.fillText(line, 232, 76 + idx * 24);
  });

  // Right browser preview pane
  ctx.fillStyle = '#f3efe6';
  ctx.fillRect(650, 54, 354, 502);

  // Browser URL bar
  ctx.fillStyle = '#e4dfd3';
  ctx.fillRect(650, 54, 354, 34);
  ctx.fillStyle = '#5b574f';
  ctx.font = '12px monospace';
  ctx.fillText('https://metapoolgroup.com', 666, 75);

  // Preview content
  ctx.fillStyle = '#171614';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('METAPOOL GROUP', 672, 128);
  ctx.fillStyle = '#c94a29';
  ctx.fillRect(672, 140, 64, 4);

  // Hero card inside preview
  ctx.fillStyle = '#234d3c';
  ctx.fillRect(672, 165, 310, 140);
  ctx.fillStyle = '#e3ece7';
  ctx.font = '600 14px sans-serif';
  ctx.fillText('ARCHITECTURAL POOLS', 690, 200);
  ctx.fillStyle = '#b9d4c7';
  ctx.font = '12px sans-serif';
  ctx.fillText('Responsive React UI • Desktop / Mobile', 690, 224);

  // Two mini cards
  ctx.fillStyle = '#eae4d7';
  ctx.fillRect(672, 324, 148, 120);
  ctx.fillRect(834, 324, 148, 120);
  ctx.fillStyle = '#171614';
  ctx.font = '600 12px monospace';
  ctx.fillText('01 / DESIGN', 684, 352);
  ctx.fillText('02 / BUILD', 846, 352);

  // Status bar
  ctx.fillStyle = '#c94a29';
  ctx.fillRect(0, 550, 1024, 26);
  ctx.fillStyle = '#fff';
  ctx.font = '500 12px monospace';
  ctx.fillText('MAIN*  TypeScript React   UTF-8   Vite Build: Ready', 18, 567);

  return configureTexture(canvas);
}

export function createVerticalMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 820;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#161618';
  ctx.fillRect(0, 0, 512, 820);

  // Header
  ctx.fillStyle = '#232226';
  ctx.fillRect(0, 0, 512, 44);
  ctx.fillStyle = '#e67a5c';
  ctx.font = '600 14px monospace';
  ctx.fillText('ORACLE RESPONSYS // RPL & SQL', 20, 28);

  // SQL section
  ctx.fillStyle = '#8abeb7';
  ctx.font = '14px monospace';
  const sqlLines = [
    '-- Audience Segment Query',
    'SELECT',
    '  c.customer_id,',
    '  c.email_address,',
    '  c.preferred_locale',
    'FROM customers c',
    'JOIN subscriptions s',
    '  ON s.id = c.sub_id',
    "WHERE s.status = 'ACTIVE'",
    "  AND c.region = 'EU';",
  ];
  sqlLines.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#78746c' : i === 1 || i === 5 || i === 6 || i === 8 ? '#e67a5c' : '#dcd7cc';
    ctx.fillText(line, 22, 86 + i * 26);
  });

  // Divider
  ctx.fillStyle = '#2e2d32';
  ctx.fillRect(20, 368, 472, 2);

  // Email template preview block
  ctx.fillStyle = '#f5f2eb';
  ctx.fillRect(34, 396, 444, 384);
  ctx.fillStyle = '#171614';
  ctx.fillRect(34, 396, 444, 56);
  ctx.fillStyle = '#f5f2eb';
  ctx.font = '600 15px monospace';
  ctx.fillText('CAMPAIGN_JOURNEY_A_B', 54, 430);

  ctx.fillStyle = '#234d3c';
  ctx.fillRect(58, 476, 396, 110);
  ctx.fillStyle = '#fff';
  ctx.font = '14px monospace';
  ctx.fillText('<#if profile.segment == "PRO">', 76, 516);
  ctx.fillText('  Personalize Offer Block', 76, 542);
  ctx.fillText('</#if>', 76, 568);

  ctx.fillStyle = '#c94a29';
  ctx.fillRect(58, 610, 180, 44);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('DEPLOY TEST', 96, 637);

  ctx.fillStyle = '#5b574f';
  ctx.font = '13px monospace';
  ctx.fillText('Deliverability: 99.4% | Responsive OK', 58, 706);

  return configureTexture(canvas);
}

export function createSecurityLaptopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0e1311';
  ctx.fillRect(0, 0, 768, 480);

  ctx.fillStyle = '#18221e';
  ctx.fillRect(0, 0, 768, 34);
  ctx.fillStyle = '#7bd3a5';
  ctx.font = '600 13px monospace';
  ctx.fillText('armond@uet-cybersec-lab: ~/net-audit', 18, 22);

  const lines = [
    '$ nmap -sV --script=ssl-enum-ciphers 10.24.0.1/24',
    '[+] Host 10.24.0.14 (gateway-fshf) is up (0.0021s latency)',
    '[+] TLSv1.3 cipher suite verified: AEAD-AES256-GCM-SHA384',
    '[+] Vulnerability assessment: 0 critical / 0 high',
    '',
    '$ systemctl status firewalld net-monitor',
    '  Active: active (running) — Live Event Monitoring',
    '  Packets inspected: 148,920 | Dropped: 12',
    '',
    '[COURSEWORK] Network Security • Ethical Hacking',
    '[COURSEWORK] Cryptography • Incident Response • Forensics',
  ];

  lines.forEach((line, i) => {
    ctx.fillStyle = line.startsWith('[+]')
      ? '#7bd3a5'
      : line.startsWith('[COURSEWORK]')
        ? '#e8b967'
        : line.startsWith('$')
          ? '#ffffff'
          : '#9db8ab';
    ctx.font = '15px monospace';
    ctx.fillText(line, 20, 74 + i * 33);
  });

  return configureTexture(canvas);
}

export function createQaTabletTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#fbf9f4';
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = '#171614';
  ctx.fillRect(0, 0, 512, 66);
  ctx.fillStyle = '#fbf9f4';
  ctx.font = '600 18px monospace';
  ctx.fillText('TEST IO // QA RUN #18', 24, 41);

  const items = [
    { id: 'TC-01', title: 'Checkout flow edge cases', state: 'PASS', color: '#234d3c' },
    { id: 'TC-02', title: 'Mobile 375px layout check', state: 'BUG', color: '#c94a29' },
    { id: 'TC-03', title: 'Admin auth & image upload', state: 'PASS', color: '#234d3c' },
    { id: 'TC-04', title: 'Odoo cart sync latency', state: 'PASS', color: '#234d3c' },
    { id: 'TC-05', title: 'Exploratory session notes', state: 'OPEN', color: '#8f6b24' },
  ];

  items.forEach((item, i) => {
    const y = 96 + i * 96;
    ctx.fillStyle = '#f3efe6';
    ctx.fillRect(24, y, 464, 78);
    ctx.strokeStyle = '#d4cdc0';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, y, 464, 78);

    ctx.fillStyle = '#6c675d';
    ctx.font = '600 13px monospace';
    ctx.fillText(item.id, 42, y + 28);

    ctx.fillStyle = '#171614';
    ctx.font = '600 16px sans-serif';
    ctx.fillText(item.title, 42, y + 54);

    ctx.fillStyle = item.color;
    ctx.fillRect(392, y + 22, 76, 32);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 13px monospace';
    ctx.fillText(item.state, 412, y + 43);
  });

  return configureTexture(canvas);
}

export function createPhoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#171614';
  ctx.fillRect(0, 0, 256, 512);
  ctx.fillStyle = '#f3efe6';
  ctx.fillRect(14, 24, 228, 464);

  ctx.fillStyle = '#c94a29';
  ctx.fillRect(28, 56, 200, 96);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('OAKFIELD', 44, 98);
  ctx.font = '12px monospace';
  ctx.fillText('MOBILE QA VIEW', 44, 122);

  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = '#eae4d7';
    ctx.fillRect(28, 174 + i * 72, 200, 56);
    ctx.fillStyle = '#171614';
    ctx.fillRect(42, 192 + i * 72, 110, 8);
    ctx.fillStyle = '#6c675d';
    ctx.fillRect(42, 208 + i * 72, 150, 6);
  }

  return configureTexture(canvas);
}

export function createWallPosterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f4efe4';
  ctx.fillRect(0, 0, 512, 680);

  // Subtle architectural grid
  ctx.strokeStyle = '#ddd6c7';
  ctx.lineWidth = 2;
  for (let x = 48; x < 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  for (let y = 48; y < 680; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Swiss circle & bar
  ctx.fillStyle = '#c94a29';
  ctx.beginPath();
  ctx.arc(256, 250, 122, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#171614';
  ctx.fillRect(64, 410, 384, 8);

  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('TIRANA STUDIO', 64, 472);

  ctx.fillStyle = '#5b574f';
  ctx.font = '20px monospace';
  ctx.fillText('41.3275 N / 19.8187 E', 64, 516);
  ctx.fillText('DEV  //  QA  //  CYBERSEC', 64, 554);

  ctx.fillStyle = '#234d3c';
  ctx.fillRect(64, 594, 140, 18);

  return configureTexture(canvas);
}

export function createWoodFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8b6a4b';
  ctx.fillRect(0, 0, 512, 512);

  const plankHeight = 64;
  const shades = ['#8d6c4d', '#826143', '#947252', '#7c5c3e'];
  for (let row = 0; row < 8; row++) {
    ctx.fillStyle = shades[row % shades.length];
    ctx.fillRect(0, row * plankHeight, 512, plankHeight - 2);

    // Subtle wood grain lines
    ctx.fillStyle = 'rgba(42, 26, 14, 0.12)';
    for (let g = 0; g < 4; g++) {
      ctx.fillRect(0, row * plankHeight + 12 + g * 13, 512, 1.5);
    }

    // Staggered plank seam
    const seamX = ((row * 173 + 90) % 440) + 32;
    ctx.fillStyle = '#5a412a';
    ctx.fillRect(seamX, row * plankHeight, 2, plankHeight);
    ctx.fillRect(0, row * plankHeight + plankHeight - 2, 512, 2);
  }

  return configureTexture(canvas, 3, 3);
}
