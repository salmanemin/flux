const paths={
 'qr-code':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v2M14 20h2M20 20v1M17 20v1M20 17h1"/>',
 braces:'<path d="M8 3H5a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-3"/>',
 fingerprint:'<path d="M12 11a2 2 0 0 0-2 2c0 3.5-.5 6-1.5 8M14 13c0 3 .3 5.2 1 7M7 15c-.1 2-.4 3.7-1 5M17 15c.1 1.5.4 2.8 1 4M5 11a7 7 0 0 1 14 0M3 11a9 9 0 0 1 18 0M12 7a4 4 0 0 1 4 4v1"/>',
 binary:'<path d="M6 4v6M6 14v6M4 7h4M4 17h4M14 4h4v6h-4zM14 14h4v6h-4z"/>',
 'file-diff':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h2M14 13h2M8 17h2M14 17h2"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/>',
 'code-xml':'<path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"/>',
 'key-round':'<path d="M2 18v3h3l2.2-2.2"/><path d="M7.2 18.8 14 12a5 5 0 1 0-2-2l-6.8 6.8"/><circle cx="17" cy="7" r="1"/>',
 hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
 'calendar-clock':'<path d="M8 2v4M16 2v4M3 10h12M5 4h14a2 2 0 0 1 2 2v7"/><rect x="3" y="4" width="18" height="17" rx="2"/><circle cx="18" cy="18" r="3"/><path d="M18 16.5V18l1 1"/>',
 palette:'<path d="M12 3a9 9 0 0 0 0 18h1.2a2 2 0 0 0 1.6-3.2 1.8 1.8 0 0 1 1.4-2.8H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="11" cy="7" r=".8"/><circle cx="16" cy="8" r=".8"/>',
 regex:'<path d="M4 7V4l3 3-3 3V7h16M8 15c0 3-3 3-3 0s3-3 3 0ZM15 12l5 6M20 12l-5 6"/>',
 'case-sensitive':'<path d="M3 19 8 5l5 14M5 14h6M16 11h4M18 8v11"/><circle cx="18" cy="17" r="2"/>',
 text:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
 'file-code':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M10 13l-2 2 2 2M14 17l2-2-2-2"/>',
 table:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 'whole-word':'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M7 13l2.5-6 2.5 6M8 11h3M16 10v4M16 7h.01"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 'lock-keyhole':'<circle cx="12" cy="16" r="1"/><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
 network:'<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3h14v3M12 8v5"/>',
 scaling:'<path d="M21 3 9 15M21 3v7M21 3h-7"/><path d="M3 21h7M3 21v-7M3 21l8-8M14 10l-4-4M10 14l-4-4"/>',
 layers:'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
 house:'<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-8h6v8"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 user:'<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="5"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
 'panel-left-close':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 15l-3-3 3-3"/>',
 x:'<path d="m18 6-12 12M6 6l12 12"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>',
 moon:'<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>'
};

export function icon(name,size=20){
 const markup=paths[name];
 if(!markup)throw new Error(`Unknown Lucide icon: ${name}`);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('width',String(size));
 svg.setAttribute('height',String(size));
 svg.setAttribute('fill','none');
 svg.setAttribute('stroke','currentColor');
 svg.setAttribute('stroke-width','1.8');
 svg.setAttribute('stroke-linecap','round');
 svg.setAttribute('stroke-linejoin','round');
 svg.setAttribute('aria-hidden','true');
 svg.setAttribute('focusable','false');
 svg.classList.add('lucide-icon');
 svg.innerHTML=markup;
 return svg;
}
