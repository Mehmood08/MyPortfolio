import React, { useState, useEffect } from 'react';
import './styles/theme.css';
import useWindows from './hooks/useWindows';
import Window from './components/Window';
import Taskbar from './components/Taskbar';

const APPS = [
  { id: 'my-computer', title: 'My Computer', icon: '💻', defaultWidth: 500, defaultHeight: 400 },
  { id: 'about', title: 'About Me', icon: '👤', defaultWidth: 450, defaultHeight: 500 },
  { id: 'projects', title: 'Projects', icon: '📂', defaultWidth: 550, defaultHeight: 450 },
  { id: 'skills', title: 'Skills', icon: '⚡', defaultWidth: 400, defaultHeight: 450 },
  { id: 'contact', title: 'Contact', icon: '📧', defaultWidth: 400, defaultHeight: 500 },
];

function App() {
  const { 
    windows, focusedId, openWindow, closeWindow, 
    toggleMinimize, toggleMaximize, focusWindow, updatePosition 
  } = useWindows();
  
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    // Simulate boot
    const timer = setTimeout(() => setIsBooting(false), 2000);
    
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const isMobile = windowWidth < 768;

  const toggleTheme = () => {
    setTheme(prev => prev === 'blue' ? 'dark' : 'blue');
  };

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      // Using Web3Forms API (Free, no-backend required)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: "a57fdae5-07cd-4097-8a0d-81af8d299732", 
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
          subject: "New Portfolio Message"
        })
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus('success');
        setContactForm({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  const renderWindowContent = (id) => {
    switch (id) {
      case 'my-computer':
        return (
          <div style={{ display: 'flex', height: '100%' }}>
            {/* XP Sidebar */}
            <div className="window-sidebar" style={{
              width: '180px',
              background: 'var(--xp-sidebar-bg)',
              padding: '12px',
              color: 'white',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              borderRight: '1px solid var(--xp-blue-dark)'
            }}>
              <div>
                <h4 style={{ fontSize: '11px', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '3px', marginBottom: '8px' }}>System Tasks</h4>
                <div style={{ fontSize: '10px', color: '#aad4ff', cursor: 'pointer' }}>View system info</div>
                <div style={{ fontSize: '10px', color: '#aad4ff', cursor: 'pointer' }}>Add/Remove programs</div>
              </div>
              <div>
                <h4 style={{ fontSize: '11px', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '3px', marginBottom: '8px' }}>Other Places</h4>
                <div style={{ fontSize: '10px', color: '#aad4ff', cursor: 'pointer' }}>My Documents</div>
                <div style={{ fontSize: '10px', color: '#aad4ff', cursor: 'pointer' }}>Shared Documents</div>
                <div style={{ fontSize: '10px', color: '#aad4ff', cursor: 'pointer' }}>Control Panel</div>
              </div>
            </div>

            {/* Content Area */}
            <div style={{ flex: 1, padding: '20px', background: 'white', overflowY: 'auto' }}>
              <div style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>
                <div style={{ fontSize: '10px', fontWeight: '800', color: '#003399', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  Mehmood Shah's Professional Digital Workspace
                </div>
                <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>Access verified engineering archives and professional modules.</div>
              </div>
              
              <div className="folder-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                gap: '20px'
              }}>
                {APPS.filter(app => app.id !== 'my-computer').map(app => (
                  <div 
                    key={app.id} 
                    className="folder-icon"
                    onDoubleClick={() => openWindow(app)}
                    style={{ 
                      textAlign: 'center', 
                      cursor: 'pointer',
                      padding: '12px',
                      borderRadius: '8px',
                      transition: 'all 0.2s',
                      border: '1px solid transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#eef7ff';
                      e.currentTarget.style.borderColor = '#cce5ff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'transparent';
                    }}
                  >
                    <div style={{ 
                      fontSize: '44px', 
                      marginBottom: '8px',
                      filter: 'drop-shadow(1px 2px 4px rgba(0,0,0,0.15))' 
                    }}>{app.icon}</div>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#1a1a1a' }}>{app.title}</div>
                    <div style={{ fontSize: '9px', color: '#003399', marginTop: '3px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Engineering Archive</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div style={{ height: '100%', background: '#fff', overflowY: 'auto' }}>
            {/* Professional Header Banner */}
            <div style={{ 
              background: 'linear-gradient(90deg, #f8f9fa, #e9ecef)', 
              padding: isMobile ? '20px' : '30px 40px', 
              borderBottom: '1px solid #dee2e6',
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: isMobile ? '20px' : '30px',
              alignItems: isMobile ? 'flex-start' : 'center'
            }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src="/profile.jpg" 
                  alt="Mehmood Shah" 
                  style={{ 
                    width: isMobile ? '80px' : '100px', height: isMobile ? '80px' : '100px', borderRadius: '15px', objectFit: 'cover',
                    border: '4px solid white', boxShadow: '0 6px 15px rgba(0,0,0,0.1)'
                  }} 
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://ui-avatars.com/api/?name=Mehmood+Shah&background=245edc&color=fff&size=200"; }}
                />
                <div style={{ position: 'absolute', bottom: '-5px', right: '-5px', width: '24px', height: '24px', background: '#2ecc71', borderRadius: '50%', border: '4px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}></div>
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ margin: '0 0 5px 0', fontSize: '28px', color: '#1a1a1a', fontWeight: '800' }}>Mehmood Shah</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <p style={{ margin: 0, color: 'var(--xp-blue-primary)', fontWeight: '600', fontSize: '16px' }}>Full Stack Web Developer</p>
                  <span style={{ fontSize: '10px', color: '#6c757d', background: '#e9ecef', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>AI & ENTERPRISE</span>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {['Angular', 'React.js', 'Node.js', 'Express', 'JavaScript'].map(tag => (
                    <span key={tag} style={{ fontSize: '10px', background: 'white', border: '1px solid #dee2e6', padding: '2px 10px', borderRadius: '20px', color: '#495057', fontWeight: '500' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Sequential Content Area */}
            <div style={{ padding: isMobile ? '20px' : '30px 40px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '30px' : '45px', maxWidth: '800px', margin: '0 auto' }}>
                
                {/* Step 01: Identity */}
                <section id="step-01">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--xp-blue-primary)', marginBottom: '20px' }}>
                    <div style={{ height: '2px', width: '20px', background: 'var(--xp-blue-primary)' }}></div>
                    <h3 style={{ fontSize: '15px', textTransform: 'uppercase', margin: 0, letterSpacing: '1px', fontWeight: '800' }}>01 / Professional Profile</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '20px', alignItems: isMobile ? 'center' : 'flex-start', marginBottom: '20px', textAlign: isMobile ? 'center' : 'left' }}>
                    <img 
                      src="/profile.jpg" 
                      alt="Mehmood Shah" 
                      style={{ 
                        width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover',
                        border: '3px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                      }} 
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://ui-avatars.com/api/?name=Mehmood+Shah&background=245edc&color=fff&size=200"; }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'center' : 'flex-start' }}>
                      <h2 style={{ fontSize: '22px', margin: '0 0 5px 0' }}>Mehmood Shah</h2>
                      <p style={{ color: '#666', margin: 0, fontSize: '13px' }}>Full Stack Developer | AI Enthusiast</p>
                      <div style={{ marginTop: '8px' }}>
                         <span style={{ padding: '2px 8px', background: '#2ecc71', color: 'white', borderRadius: '20px', fontSize: '9px', fontWeight: 'bold' }}>● AVAILABLE FOR WORK</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', lineHeight: '1.7', color: '#495057', textAlign: 'justify' }}>
                    I am a results-oriented Full Stack Developer with specialized expertise in <strong>Angular</strong> and <strong>React</strong>. I have a proven track record of architecting enterprise-grade applications and innovative AI-driven tools. My core accomplishments include developing a sophisticated 'Truth Reading' verification system for an <strong>AI Resume Generator</strong> and integrating <strong>Gemini AI</strong> for intelligent LinkedIn profile data extraction. Beyond AI, I have deep experience in system modernization, particularly with <strong>Boothby Therapy Services (BTS)</strong>, where I led the migration of legacy monolithic architectures to modern, high-performance <strong>Standalone Components</strong>. I am dedicated to engineering excellence, modular design, and solving complex technical challenges with elegant, scalable solutions.
                  </p>
                </section>

                {/* Step 02: Technical Arsenal */}
                <section id="step-02">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--xp-blue-primary)', marginBottom: '15px' }}>
                    <span style={{ fontWeight: '800', fontSize: '12px' }}>STEP 02 //</span>
                    <h3 style={{ fontSize: '14px', textTransform: 'uppercase', margin: 0 }}>Technical Arsenal</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '10px' }}>
                    {[
                      { skill: 'Frontend', tools: 'Angular, React, Next.js' },
                      { skill: 'Backend', tools: 'Node.js, Express, SQL' },
                      { skill: 'Advanced', tools: 'AI Integration, Google OAuth' },
                      { skill: 'Architecture', tools: 'Standalone, Modular' }
                    ].map(s => (
                      <div key={s.skill} style={{ padding: '12px', border: '1px solid #f0f0f0', borderRadius: '8px', background: '#fafafa' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#333' }}>{s.skill}</div>
                        <div style={{ fontSize: '11px', color: '#888' }}>{s.tools}</div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Step 03: Experience */}
                <section id="step-03">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--xp-blue-primary)', marginBottom: '15px' }}>
                    <span style={{ fontWeight: '800', fontSize: '12px' }}>STEP 03 //</span>
                    <h3 style={{ fontSize: '14px', textTransform: 'uppercase', margin: 0 }}>Professional Journey</h3>
                  </div>
                  <div style={{ borderLeft: '2px solid #eee', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                     <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-27px', top: '5px', width: '12px', height: '12px', background: 'var(--xp-blue-primary)', borderRadius: '50%', border: '2px solid white' }}></div>
                        <h4 style={{ fontSize: '13px', margin: '0 0 5px 0' }}>Boothby Therapy Services (BTS)</h4>
                        <p style={{ fontSize: '11px', color: '#888', margin: '0 0 8px 0' }}>Enterprise Project | Modular Migration</p>
                        <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.5' }}>Redesigned legacy monolithic architecture into modern standalone components. Developed complex time-tracking audit modules.</p>
                     </div>
                     <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-27px', top: '5px', width: '12px', height: '12px', background: 'var(--xp-blue-primary)', borderRadius: '50%', border: '2px solid white' }}></div>
                        <h4 style={{ fontSize: '13px', margin: '0 0 5px 0' }}>AI Resume Generator</h4>
                        <p style={{ fontSize: '11px', color: '#888', margin: '0 0 8px 0' }}>Product Development | AI Integration</p>
                        <p style={{ fontSize: '12px', color: '#666', lineHeight: '1.5' }}>End-to-end development of an AI-driven CV tailoring tool with Google OAuth and custom signup flow.</p>
                     </div>
                  </div>
                </section>

                {/* Step 04: Contact */}
                <section id="step-04" style={{ paddingBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--xp-blue-primary)', marginBottom: '15px' }}>
                    <span style={{ fontWeight: '800', fontSize: '12px' }}>STEP 04 //</span>
                    <h3 style={{ fontSize: '14px', textTransform: 'uppercase', margin: 0 }}>Connectivity</h3>
                  </div>
                     {[
                       { 
                         label: 'LinkedIn', 
                         value: 'mehmood-shah', 
                         icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="#0077b5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>, 
                         url: 'https://linkedin.com/in/mehmood-shah-2152a7303' 
                       },
                       { 
                         label: 'GitHub', 
                         value: 'Mehmood08', 
                         icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="#333"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-60.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>, 
                         url: 'https://github.com/Mehmood08' 
                       },
                       { 
                         label: 'Email', 
                         value: 'meermehmood08@gmail.com', 
                         icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>, 
                         url: 'mailto:meermehmood08@gmail.com' 
                       },
                       { 
                         label: 'Phone', 
                         value: '03470022213', 
                         icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#27ae60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>, 
                         url: 'tel:03470022213' 
                       }
                     ].map(c => (
                       <a 
                        key={c.label} 
                        href={c.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ 
                          padding: '12px', 
                          background: '#f8f9fa', 
                          borderRadius: '8px', 
                          border: '1px solid #eee',
                          textDecoration: 'none',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '5px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#e5f3ff';
                          e.currentTarget.style.borderColor = 'var(--xp-blue-primary)';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = '#f8f9fa';
                          e.currentTarget.style.borderColor = '#eee';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                       >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#888' }}>
                            {c.icon} {c.label}
                          </div>
                          <div style={{ fontSize: '11px', color: '#333', fontWeight: 'bold', wordBreak: 'break-all', marginTop: '2px' }}>{c.value}</div>
                       </a>
                     ))}
                  
                   {/* Goal Footer - Integrated Step-wise */}
                   <div style={{ marginTop: '30px', padding: '15px', background: '#fff9e6', borderLeft: '4px solid #f39c12', fontSize: '12px', color: '#7f8c8d' }}>
                      <strong>Core Goal:</strong> {windows.find(w => w.id === 'about')?.title === 'About Me' ? "My objective is to bridge the gap between complex enterprise logic and intuitive user experiences. I am dedicated to modernizing mission-critical systems and integrating cutting-edge AI features to create scalable digital solutions that drive long-term business value and exceed client expectations." : ""}
                   </div>
                </section>
              </div>
            </div>
          </div>
        );
      case 'projects':
        return (
          <div style={{ height: '100%', background: '#f8f9fa', overflowY: 'auto', padding: isMobile ? '15px' : '30px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', maxWidth: '900px', margin: '0 auto' }}>
              {[
                { 
                  title: 'My Resume (AI CV Builder)', 
                  type: 'Product Development // AI Integration',
                  desc: 'A comprehensive career tool that leverages AI to transform professional profiles into high-impact CVs.',
                  features: [
                    'Gemini AI integration for real-time text verification & suggestions.',
                    'Automated LinkedIn profile parsing for rapid data entry.',
                    'Secure Google OAuth integration & specialized signup flows.',
                    'Multi-template PDF generation with dynamic content layout.'
                  ],
                  tags: ['React', 'Gemini AI', 'Tailwind', 'Firebase'],
                  demoUrl: 'https://my-resumes-alpha.vercel.app/',
                  repoUrl: 'https://github.com/Mehmood08/my-resume',
                  color: '#245edc'
                },
                { 
                  title: 'Boothby Therapy Services (BTS)', 
                  type: 'Enterprise ERP // Architecture Migration',
                  desc: 'Modernizing legacy healthcare ERP infrastructure to improve scalability and system performance.',
                  features: [
                    'Migration of legacy monolithic pipes to modern Standalone Components.',
                    'Development of sophisticated Time-Tracking Audit modules.',
                    'Advanced data visualization for patient therapy performance.',
                    'Optimization of enterprise-scale Bootstrap 4 to 5 UI layers.'
                  ],
                  tags: ['Angular', 'TypeScript', 'RxJS', 'Standalone'],
                  demoUrl: '#',
                  repoUrl: 'https://github.com/Mehmood08',
                  color: '#dd0031'
                },
                { 
                  title: 'Mehmood Shah Portfolio', 
                  type: 'Creative UI Engineering // Personal Branding',
                  desc: 'A high-fidelity, interactive React application that reimagines the classic Windows XP "Luna Blue" environment as a modern professional showcase.',
                  features: [
                    'Pixel-perfect recreation of the Luna Blue theme using CSS variables.',
                    'Custom interactive window management system (Minimize/Maximize Logic).',
                    'Dynamic Dashboard components (Skill Matrix & Step-wise About layout).',
                    'Integrated functional Contact system with real-time email delivery.',
                    'Responsive design maintaining the nostalgic desktop metaphor.'
                  ],
                  tags: ['React', 'Vanilla CSS', 'Web3Forms', 'UX Design'],
                  demoUrl: 'https://mehmood-shah-portfolio-lft7.vercel.app/',
                  repoUrl: 'https://github.com/Mehmood08/MyPortfolio',
                  color: '#245edc'
                }
              ].map((p, i) => (
                <div key={i} style={{ 
                  background: 'white', border: '1px solid #dee2e6', borderRadius: '16px', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column',
                  borderLeft: `6px solid ${p.color}`, overflow: 'hidden'
                }}>
                  <div style={{ padding: isMobile ? '15px' : '25px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                    {/* High-Level Info */}
                    <div style={{ flex: '1', minWidth: isMobile ? '100%' : '250px' }}>
                      <span style={{ fontSize: '10px', fontWeight: '800', color: p.color, letterSpacing: '1.5px', textTransform: 'uppercase' }}>{p.type}</span>
                      <h3 style={{ fontSize: '20px', margin: '8px 0 12px 0', color: '#1a1a1a', fontWeight: '800' }}>{p.title}</h3>
                      <p style={{ fontSize: '13px', color: '#495057', lineHeight: '1.6', margin: '0 0 20px 0' }}>{p.desc}</p>
                      
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {p.tags.map(tag => (
                          <span key={tag} style={{ fontSize: '10px', background: '#f8f9fa', color: '#6c757d', padding: '3px 10px', borderRadius: '4px', border: '1px solid #eee', fontWeight: '600' }}>{tag}</span>
                        ))}
                      </div>
                    </div>

                    {/* Features List */}
                    <div style={{ flex: '1.2', minWidth: isMobile ? '100%' : '300px', background: '#fcfcfc', padding: '20px', borderRadius: '12px', border: '1px solid #f1f3f5' }}>
                       <h4 style={{ fontSize: '11px', textTransform: 'uppercase', color: '#adb5bd', margin: '0 0 15px 0', letterSpacing: '1px' }}>Engineered Features</h4>
                       <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          {p.features.map((feat, idx) => (
                            <li key={idx} style={{ fontSize: '12px', color: '#495057', display: 'flex', gap: '10px' }}>
                               <span style={{ color: p.color, fontWeight: 'bold' }}>•</span>
                               {feat}
                            </li>
                          ))}
                       </ul>
                    </div>

                    {/* Action Panel */}
                    <div style={{ width: '100%', borderTop: '1px solid #f1f3f5', marginTop: '10px', paddingTop: '20px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                       <a href={p.repoUrl} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#fff', color: '#333', fontSize: '12px', textDecoration: 'none', borderRadius: '8px', border: '1px solid #dee2e6', fontWeight: '600', transition: 'all 0.2s' }}>
                         <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-60.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                         SOURCE CODE
                       </a>
                       {p.demoUrl !== '#' && (
                         <a href={p.demoUrl} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 25px', background: p.color, color: 'white', fontSize: '12px', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold', boxShadow: `0 4px 10px ${p.color}44`, transition: 'all 0.2s' }}>
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                           VIEW LIVE PROJECT
                         </a>
                       )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'skills':
        return (
          <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: isMobile ? 'column' : 'row', overflow: 'hidden' }}>
            {/* Left Pane: Main Skill Matrix (70%) */}
            <div style={{ flex: isMobile ? '1' : '7', overflowY: 'auto', padding: isMobile ? '20px' : '30px', borderRight: isMobile ? 'none' : '1px solid #f1f3f5', borderBottom: isMobile ? '1px solid #f1f3f5' : 'none' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '25px' : '35px' }}>
                
                {/* Frontend Stack */}
                <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: '4px', height: '16px', background: '#245edc', borderRadius: '2px' }}></div>
                    <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#1a1a1a', margin: 0, letterSpacing: '1px', fontWeight: '800' }}>Frontend Architecture</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '15px' }}>
                    {[
                      { 
                        name: 'React.js Ecosystem', 
                        details: 'Hooks, Context API, Redux Toolkit, Next.js', 
                        level: 92, 
                        color: '#61dafb',
                        icon: <svg width="18" height="18" viewBox="-11.5 -10.23174 23 20.46348" fill="#61dafb"><circle cx="0" cy="0" r="2.05" fill="#61dafb"/><g stroke="#61dafb" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></g></svg>
                      },
                      { 
                        name: 'Angular Framework', 
                        details: 'Standalone Components, RxJS, Modular', 
                        level: 95, 
                        color: '#dd0031',
                        icon: <svg width="18" height="18" viewBox="0 0 250 250" fill="#dd0031"><polygon points="125,30 125,30 125,30 31.9,63.2 46.1,186.3 125,230 125,230 125,230 203.9,186.3 218.1,63.2"/><polygon fill="#C3002F" points="125,30 125,52.2 125,52.1 125,153.4 125,153.4 125,230 125,230 203.9,186.3 218.1,63.2"/><path fill="#FFFFFF" d="M125,52.1L66.8,182.6h21.7l11.7-29.2h49.4l11.7,29.2h21.7L125,52.1z M142,135.4H108l17-40.9L142,135.4z"/></svg>
                      }
                    ].map(s => (
                      <div key={s.name} style={{ background: '#fcfcfc', border: '1px solid #f1f3f5', borderRadius: '10px', padding: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                           {s.icon}
                           <div>
                              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{s.name}</div>
                              <div style={{ fontSize: '9px', color: '#888' }}>{s.details}</div>
                           </div>
                        </div>
                        <div style={{ height: '3px', background: '#f1f3f5', borderRadius: '2px', overflow: 'hidden' }}>
                           <div style={{ height: '100%', width: `${s.level}%`, background: s.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Backend & Logic */}
                <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: '4px', height: '16px', background: '#27ae60', borderRadius: '2px' }}></div>
                    <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#1a1a1a', margin: 0, letterSpacing: '1px', fontWeight: '800' }}>Backend & Databases</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '15px' }}>
                    {[
                      { 
                        name: 'Node.js / Express', 
                        details: 'REST APIs, Secure Auth, Middleware', 
                        level: 88, 
                        color: '#339933',
                        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="#339933"><path d="M14.28 2L12 3.32 9.72 2h-4.4v14.68l6.68 3.32 6.68-3.32V2h-4.4zm.12 12.84l-2.4 1.2-2.4-1.2V5.16l2.4-1.2 2.4 1.2v9.68z"/></svg>
                      },
                      { 
                        name: 'SQL & PostgreSQL', 
                        details: 'Query Optimization, Schema Design', 
                        level: 85, 
                        color: '#336791',
                        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="#336791"><path d="M12 2C6.48 2 2 4.02 2 6.5s4.48 4.5 10 4.5 10-2.02 10-4.5S17.52 2 12 2zm0 13c-4.47 0-8.24-1.54-9.5-3.66v2.16c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-2.16c-1.26 2.12-5.03 3.66-9.5 3.66zm0 5c-4.47 0-8.24-1.54-9.5-3.66v2.16c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-2.16c-1.26 2.12-5.03 3.66-9.5 3.66z"/></svg>
                      }
                    ].map(s => (
                      <div key={s.name} style={{ background: '#fcfcfc', border: '1px solid #f1f3f5', borderRadius: '10px', padding: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                           {s.icon}
                           <div>
                              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{s.name}</div>
                              <div style={{ fontSize: '9px', color: '#888' }}>{s.details}</div>
                           </div>
                        </div>
                        <div style={{ height: '3px', background: '#f1f3f5', borderRadius: '2px', overflow: 'hidden' }}>
                           <div style={{ height: '100%', width: `${s.level}%`, background: s.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Languages & Others */}
                <section>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: '4px', height: '16px', background: '#f1c40f', borderRadius: '2px' }}></div>
                    <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#1a1a1a', margin: 0, letterSpacing: '1px', fontWeight: '800' }}>Programming & Styling</h3>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(280px, 1fr))', gap: '15px' }}>
                    {[
                      { 
                        name: 'JavaScript / TypeScript', 
                        details: 'Functional Coding, Async, ES6+', 
                        level: 90, 
                        color: '#f7df1e',
                        icon: <svg width="18" height="18" viewBox="0 0 448 448" fill="#f7df1e"><path d="M0 0v448h448v-448h-448zm243.8 349.4c0 43.6-25.6 63.5-62.9 63.5-33.7 0-53.2-17.4-63.2-38.5l34.3-20.7c6.6 11.7 12.6 21.6 27.1 21.6 13.8 0 22.6-5.4 22.6-26.5v-128.8h42.2v129.4zm110.1 63.5c-35.4 0-59.3-15.3-70.1-39.6l33.1-20.1c6.5 12.9 15.6 21 37 21 16.9 0 28.3-8.1 28.3-20.7 0-14.1-11.2-19.1-30-27.3l-10.4-4.5c-30.6-13.1-51.2-29.9-51.2-61.9 0-30.6 24.3-51.4 57.6-51.4 28.6 0 46.3 10.3 56.4 28.7l-31.1 19.9c-5.9-10.4-13.7-16-25-16-12.8 0-21.6 7.6-21.6 18.2 0 11.8 7.3 16.1 25.4 23.9l10.4 4.5c35.6 15.4 56.7 31.4 56.7 65.1 0.1 35.3-26.8 51.5-62.7 51.5z"/></svg>
                      },
                      { 
                        name: 'CSS3 / Tailwind', 
                        details: 'Responsive, Animations, UI/UX', 
                        level: 85, 
                        color: '#38bdf8',
                        icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="#38bdf8"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228 1.565-.89 2.288 1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228 1.565-.89 2.288 1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>
                      }
                    ].map(s => (
                      <div key={s.name} style={{ background: '#fcfcfc', border: '1px solid #f1f3f5', borderRadius: '10px', padding: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                           {s.icon}
                           <div>
                              <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{s.name}</div>
                              <div style={{ fontSize: '9px', color: '#888' }}>{s.details}</div>
                           </div>
                        </div>
                        <div style={{ height: '3px', background: '#f1f3f5', borderRadius: '2px', overflow: 'hidden' }}>
                           <div style={{ height: '100%', width: `${s.level}%`, background: s.color }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            {/* Right Pane: Proficiency Sidepanel (30%) */}
            <div style={{ flex: isMobile ? 'none' : '3', background: '#f8f9fa', padding: isMobile ? '20px' : '30px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
               <section>
                  <h4 style={{ fontSize: '10px', textTransform: 'uppercase', color: '#adb5bd', margin: '0 0 15px 0', letterSpacing: '1px', fontWeight: '800' }}>Core Specializations</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                     {['Enterprise Systems', 'AI Integration', 'Architecture Migration', 'UI Modernization'].map(str => (
                       <div key={str} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#495057', fontWeight: '600' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--xp-blue-primary)' }}></div> {str}
                       </div>
                     ))}
                  </div>
               </section>

               <section>
                  <h4 style={{ fontSize: '10px', textTransform: 'uppercase', color: '#adb5bd', margin: '0 0 15px 0', letterSpacing: '1px', fontWeight: '800' }}>Methodology</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                     {[
                       { name: 'Agile Workflow', desc: 'Sprints & Scrums' },
                       { name: 'Clean Code', desc: 'SOLID Principles' },
                       { name: 'Perf Tuning', desc: 'Core Web Vitals' }
                     ].map(m => (
                       <div key={m.name}>
                          <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#1a1a1a' }}>{m.name}</div>
                          <div style={{ fontSize: '10px', color: '#888' }}>{m.desc}</div>
                       </div>
                     ))}
                  </div>
               </section>

               <section style={{ marginTop: 'auto', background: '#fff', padding: '15px', borderRadius: '12px', border: '1px solid #eee' }}>
                  <div style={{ fontSize: '9px', color: 'var(--xp-blue-primary)', fontWeight: '800', marginBottom: '5px' }}>LEARNING FOCUS</div>
                  <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Python for AI Models</div>
                  <div style={{ fontSize: '10px', color: '#666', marginTop: '3px' }}>Deep Learning & LLM Fine-tuning</div>
               </section>
            </div>
          </div>
        );
      case 'contact':
        if (formStatus === 'success') {
          return (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
              <div style={{ fontSize: '50px', marginBottom: '20px' }}>✅</div>
              <h3 style={{ color: '#27ae60', margin: '0 0 10px 0' }}>Message Sent Successfully!</h3>
              <p style={{ color: '#666', fontSize: '12px', textAlign: 'center', maxWidth: '300px' }}>
                Thank you for reaching out. I will get back to you at <strong>{contactForm.email}</strong> as soon as possible.
              </p>
              <button 
                onClick={() => setFormStatus('idle')}
                style={{ marginTop: '20px', padding: '10px 30px', background: 'var(--xp-blue-primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >Send Another</button>
            </div>
          );
        }
        return (
          <div style={{ height: '100%', background: '#fff', display: 'flex', flexDirection: isMobile ? 'column' : 'row', overflow: 'hidden' }}>
            {/* Left: Quick Info Sidebar */}
            <div style={{ flex: isMobile ? 'none' : '2', background: '#f0f4f9', padding: isMobile ? '25px' : '40px', borderRight: isMobile ? 'none' : '1px solid #dee2e6', borderBottom: isMobile ? '1px solid #dee2e6' : 'none', display: 'flex', flexDirection: 'column', gap: '35px' }}>
              <div>
                <h4 style={{ fontSize: '10px', textTransform: 'uppercase', color: '#adb5bd', margin: '0 0 20px 0', letterSpacing: '1.5px', fontWeight: '800' }}>Direct Channels</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { 
                      label: 'LinkedIn', 
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077b5"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>, 
                      url: 'https://linkedin.com/in/mehmood-shah-2152a7303' 
                    },
                    { 
                      label: 'GitHub', 
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="#333"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-60.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>, 
                      url: 'https://github.com/Mehmood08' 
                    },
                    { 
                      label: 'Official Email', 
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>, 
                      url: 'mailto:meermehmood08@gmail.com' 
                    }
                  ].map(c => (
                    <a key={c.label} href={c.url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: '#1a1a1a', fontSize: '13px', fontWeight: '800' }}>
                      {c.icon} {c.label}
                    </a>
                  ))}
                </div>
              </div>
              
              <div style={{ marginTop: 'auto', opacity: '0.4', fontSize: '11px', color: 'var(--xp-blue-primary)', fontWeight: 'bold', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
                &copy; 2026 MEHMOOD SHAH<br/>PORTFOLIO SYSTEM
              </div>
            </div>

            {/* Right: Modern Message Form */}
            <div style={{ flex: isMobile ? '1' : '3', padding: isMobile ? '25px' : '40px', overflowY: 'auto' }}>
               <h3 style={{ margin: '0 0 8px 0', color: '#1a1a1a', fontWeight: '800', fontSize: isMobile ? '20px' : '24px' }}>Let's Connect!</h3>
               <p style={{ margin: '0 0 30px 0', color: '#495057', fontSize: '13px', lineHeight: '1.6' }}>
                Want to reach out? Type your message here and <strong>I'll receive an email instantly</strong>. {isMobile ? "" : "I'm always open to discussing new projects or creative ideas."}
               </p>

               <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#495057', marginBottom: '8px' }}>FULL NAME</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Mehmood Shah"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      style={{ width: '100%', padding: '12px', border: '1px solid #dee2e6', borderRadius: '8px', outline: 'none', fontSize: '13px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#495057', marginBottom: '8px' }}>EMAIL ADDRESS</label>
                    <input 
                      required
                      type="email" 
                      placeholder="e.g. mehmoodshah@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      style={{ width: '100%', padding: '12px', border: '1px solid #dee2e6', borderRadius: '8px', outline: 'none', fontSize: '13px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#495057', marginBottom: '8px' }}>YOUR MESSAGE</label>
                    <textarea 
                      required
                      placeholder="How can I help you today?"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      style={{ width: '100%', padding: '12px', border: '1px solid #dee2e6', borderRadius: '8px', outline: 'none', fontSize: '13px', height: '120px', resize: 'none' }}
                    ></textarea>
                  </div>
                  
                  <button 
                    disabled={formStatus === 'sending'}
                    type="submit" 
                    style={{ 
                      marginTop: '10px',
                      padding: '12px 30px', 
                      background: 'var(--xp-blue-primary)', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px', 
                      fontWeight: 'bold', 
                      cursor: formStatus === 'sending' ? 'not-allowed' : 'pointer',
                      opacity: formStatus === 'sending' ? 0.7 : 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px'
                    }}
                  >
                    {formStatus === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                  {formStatus === 'error' && <p style={{ color: '#e74c3c', fontSize: '11px', textAlign: 'center' }}>Error sending message. Please try again.</p>}
               </form>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (isBooting) {
    return (
      <div style={{ background: '#000', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '42px', margin: 0, fontWeight: '900' }}>Windows <span style={{ color: '#f90' }}>XP</span></h1>
          <div style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: '#fff', opacity: 0.7, marginTop: '10px', fontWeight: 'bold' }}>
            Mehmood Shah Portfolio
          </div>
        </div>
        <div style={{ width: '200px', height: '15px', border: '1px solid #666', borderRadius: '3px', position: 'relative', overflow: 'hidden' }}>
          <div className="boot-bar" style={{ 
            height: '100%', width: '40px', background: '#3593ff', position: 'absolute', animation: 'boot 2s infinite linear' 
          }}></div>
        </div>
        <style>{`
          @keyframes boot {
            0% { left: -40px; }
            100% { left: 200px; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="desktop" style={{ 
      backgroundImage: 'url("/bliss.png")'
    }}>
      <div className="icons-container" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
        {APPS.filter(app => app.id === 'my-computer').map(app => (
          <div 
            key={app.id} 
            className="desktop-icon" 
            onDoubleClick={() => openWindow(app)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer', width: '80px' }}
          >
            <div style={{ fontSize: '40px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>{app.icon}</div>
            <div style={{ color: 'white', fontSize: '11px', textShadow: '1px 1px 2px black', textAlign: 'center' }}>{app.title}</div>
          </div>
        ))}
      </div>

      {windows.map(win => (
        <Window 
          key={win.id}
          window={win}
          active={focusedId === win.id}
          onClose={closeWindow}
          onMinimize={toggleMinimize}
          onMaximize={toggleMaximize}
          onFocus={focusWindow}
          updatePosition={updatePosition}
        >
          {renderWindowContent(win.id)}
        </Window>
      ))}

      {isStartOpen && (
        <div className="start-menu" style={{
          position: 'absolute', bottom: '40px', left: '0', width: '300px', height: '400px',
          background: 'var(--xp-bg-window)', border: '2px solid var(--xp-blue-secondary)',
          borderRadius: '5px 5px 0 0', zIndex: 10000, display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ 
            background: 'linear-gradient(180deg, var(--xp-blue-light) 0%, var(--xp-blue-secondary) 100%)',
            padding: '10px', color: 'white', display: 'flex', alignItems: 'center', gap: '10px'
          }}>
            <div style={{ width: '40px', height: '40px', background: 'white', border: '1px solid #fff', borderRadius: '3px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/profile.jpg" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => { e.target.onerror = null; e.target.src = "https://ui-avatars.com/api/?name=Mehmood+Shah&background=random"; }} />
            </div>
            <strong style={{ fontSize: '14px', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Mehmood Shah</strong>
          </div>
          <div style={{ flex: 1, padding: '10px', display: 'flex', gap: '10px' }}>
             <div style={{ flex: 1, borderRight: '1px solid #ddd' }}>
                <div style={{ padding: '5px', fontSize: '12px' }}>Programs</div>
                <div style={{ padding: '5px', fontSize: '12px', color: '#666' }}>Internet Explorer</div>
                <div style={{ padding: '5px', fontSize: '12px', color: '#666' }}>Outlook Express</div>
             </div>
             <div style={{ width: '100px' }}>
                <div style={{ padding: '5px', fontSize: '12px', color: '#244fa0', fontWeight: 'bold' }}>My Documents</div>
                <div style={{ padding: '5px', fontSize: '12px', color: '#244fa0', fontWeight: 'bold' }}>My Pictures</div>
             </div>
          </div>
          <div style={{ background: '#d3e5fa', padding: '10px', display: 'flex', justifyContent: 'flex-end' }}>
             <button onClick={() => setIsStartOpen(false)} style={{ 
               padding: '5px 10px', background: 'var(--xp-blue-primary)', color: 'white', border: 'none', cursor: 'pointer' 
             }}>Log Off</button>
          </div>
        </div>
      )}

      <Taskbar 
        windows={windows} 
        focusedId={focusedId} 
        onToggleMinimize={toggleMinimize} 
        onToggleStart={() => setIsStartOpen(!isStartOpen)}
      />
    </div>
  );
}

export default App;
