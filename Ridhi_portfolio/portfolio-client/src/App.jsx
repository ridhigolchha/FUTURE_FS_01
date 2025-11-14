import React from 'react';

export default function App() {
  const projects = [
    {
      id: 1,
      title: 'Project Placeholder 1',
      description: 'Short description of project 1. Replace with your own project details.',
      stack: ['React', 'CSS'],
      live: '#',
      repo: '#'
    },
    {
      id: 2,
      title: 'Project Placeholder 2',
      description: 'Short description of project 2. Replace with your own project details.',
      stack: ['Python', 'Flask'],
      live: '#',
      repo: '#'
    }
  ];

  return (
    <div style={{fontFamily:'system-ui,Segoe UI,Roboto',maxWidth:900,margin:'24px auto',padding:20}}>
      <header style={{display:'flex',alignItems:'center',gap:20}}>
        <img src="/profile.jpg" alt="Ridhi Golchha" style={{width:120,height:120,objectFit:'cover',borderRadius:12,boxShadow:'0 6px 18px rgba(0,0,0,0.12)'}} />
        <div>
          <h1 style={{margin:0}}>Ridhi Golchha</h1>
          <p style={{margin:'6px 0',color:'#374151'}}>B.Tech Student at Dayananda Sagar University — Aspiring Full Stack Developer</p>
          <p style={{margin:0,fontSize:14}}>Email: <a href="mailto:golchharidhi3@gmail.com">golchharidhi3@gmail.com</a> • Phone: +91 9148896393</p>
        </div>
      </header>

      <section style={{marginTop:24}}>
        <h2>About</h2>
        <p>
          Passionate about web development, programming and data analysis. Experienced with C, Python, HTML, CSS, Java, MySQL,
          and familiar with machine learning and data analysis workflows. Active in campus tech events and competitions.
        </p>
      </section>

      <section style={{marginTop:18}}>
        <h2>Skills</h2>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {['C', 'Python', 'HTML', 'CSS', 'Java', 'MySQL', 'Machine Learning', 'Data Analysis'].map(s=>(
            <div key={s} style={{padding:'6px 10px',borderRadius:8,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.06)',fontSize:13}}>{s}</div>
          ))}
        </div>
      </section>

      <section style={{marginTop:18}}>
        <h2>Projects</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:12}}>
          {projects.map(p=>(
            <article key={p.id} style={{padding:12,background:'#fff',borderRadius:8,boxShadow:'0 6px 18px rgba(0,0,0,0.06)'}}>
              <h3 style={{margin:'0 0 6px 0'}}>{p.title}</h3>
              <p style={{margin:'0 0 8px 0',fontSize:13,color:'#4b5563'}}>{p.description}</p>
              <div style={{fontSize:12,color:'#6b7280'}}>{p.stack.join(' • ')}</div>
              <div style={{marginTop:8}}>
                <a href={p.live} target="_blank" rel="noreferrer" style={{marginRight:8}}>Live</a>
                <a href={p.repo} target="_blank" rel="noreferrer">Code</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{marginTop:18}}>
        <h2>Resume</h2>
        <p><a href="/resume.pdf" target="_blank" rel="noreferrer">Download Ridhi's Resume (PDF)</a></p>
      </section>

      <section style={{marginTop:18}} id="contact">
        <h2>Contact</h2>
        <p>Feel free to email at <a href="mailto:golchharidhi3@gmail.com">golchharidhi3@gmail.com</a></p>
      </section>

      <footer style={{marginTop:28,fontSize:13,color:'#6b7280'}}>
        © {new Date().getFullYear()} Ridhi Golchha — Built with React + Vite.
      </footer>
    </div>
  );
}
