// To add a certificate, add one entry to this list.
(() => {
  const credly = (id, name, image) => ({
    name, org: 'Amazon Web Services · Credly', logo: image, icon: '☁',
    embed: 'https://www.credly.com/embedded_badge/' + id, height: 270,
    link: 'https://www.credly.com/badges/' + id
  });

  const certs = [
    credly('b5cdae0c-0601-433f-9a75-8fa32c12c949', 'AWS Certified AI Practitioner',
      'https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/linkedin_thumb_image.png'),
    credly('25b17902-bab9-4a58-bc6d-8bf8bd6e9d57', 'AWS Certified Cloud Practitioner',
      'https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/linkedin_thumb_image.png'),
    { name: 'MEAN Stack Development', org: 'GUVI', icon: '🌐',
      certId: '7zhQ88765053Lu951w',
      link: 'https://www.guvi.in/verify-certificate?id=7zhQ88765053Lu951w' },
    { name: 'Data Science Course', org: 'VIT Vellore · 2024', icon: '📊',
      logo: 'Certificates/Data_Science_course-VIT.png', image: 'Certificates/Data_Science_course-VIT.png',
      link: 'Certificates/Data_Science_course-VIT.pdf', button: 'Open PDF' },
    { name: 'CF4VIT 2.0 Hackathon — Participation', org: 'VIT Vellore · Feb 2026', icon: '🛡',
      logo: 'Certificates/Cyber_Forensics_Hackaton-VIT.jpeg', image: 'Certificates/Cyber_Forensics_Hackaton-VIT.jpeg',
      link: 'Certificates/Cyber_Forensics_Hackaton-VIT.jpeg', button: 'Open full image' }
  ];

  const grid = document.getElementById('cert-grid');
  if (!grid) return;

  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids);
    return node;
  };

  const title = el('strong', { id: 'cert-title' });
  const close = el('button', { type: 'button', className: 'cert-close', textContent: '×', ariaLabel: 'Close' });
  const body = el('div', { className: 'cert-modal-body' });
  const foot = el('div', { className: 'cert-modal-foot' });
  const modal = el('dialog', { className: 'cert-modal' },
    el('div', { className: 'cert-modal-head' }, title, close), body, foot);
  modal.setAttribute('aria-labelledby', 'cert-title');
  document.body.append(modal);

  close.addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => { body.replaceChildren(); document.body.style.overflow = ''; });

  function open(c) {
    title.textContent = c.name;
    let view;
    if (c.image) view = el('img', { src: c.image, alt: c.name + ' certificate' });
    else if (c.embed) view = el('iframe', { src: c.embed, title: 'Verification of ' + c.name });
    else view = el('div', {},
      el('p', { textContent: 'Issued by ' + c.org }),
      el('p', { textContent: 'Certificate ID: ' + c.certId }),
      el('p', { className: 'cert-note', textContent: 'Verification opens on the official ' + c.org + ' website.' }));
    if (c.height) view.style.height = c.height + 'px';
    body.replaceChildren(view);
    const link = el('a', { className: 'btn-primary', href: c.link, target: '_blank', rel: 'noopener',
      textContent: c.button || 'Verify on official site' });
    foot.replaceChildren(link);
    document.body.style.overflow = 'hidden';
    modal.showModal();
  }

  certs.forEach(c => {
    const logo = el('span', { className: 'cert-logo' });
    if (c.logo) {
      const img = el('img', { src: c.logo, alt: '' });
      img.onerror = () => logo.replaceChildren(c.icon);
      logo.append(img);
    } else logo.append(c.icon);
    const card = el('button', { type: 'button', className: 'cert-card' }, logo,
      el('span', { className: 'cert-name', textContent: c.name }),
      el('span', { className: 'cert-org', textContent: c.org }),
      el('span', { className: 'cert-verify', textContent: c.image ? 'View certificate' : 'Verify certificate' }));
    card.addEventListener('click', () => open(c));
    grid.append(card);
  });
})();
