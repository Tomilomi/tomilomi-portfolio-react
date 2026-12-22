// La identidad depende del nombre, incluso cuando cambia el orden en un proyecto.
const groups = {
  headline: ["Java", "PostgreSQL", "Express", "Maven"],
  magazine: ["JavaScript", "Node.js", "Redis", "SignalR"],
  typewriter: ["Python", "REST APIs", "SQLite", "Multer"],
  poster: ["C#", "React", "Linux", "JWT"],
  archive: ["Bash", "MySQL", "ASP.NET Core"],
  ochre: ["SQL", "Spring Boot", "Docker", "Sequelize"],
  graph: ["SQL Server", "Excel", "EF Core"],
  worn: [".NET", "Git", "CORS"],
}
const prints = new Map(Object.entries(groups).flatMap(([style,names])=>names.map(name=>[name,style])))
// Los intereses conservan el orden al traducirse.
const interests = ["magazine", "poster", "graph", "archive"]

export default function Cutouts({items,variant}) {
  return <p className={`cutouts ${variant}`}>
    {items.map((name,i)=><span key={name}>
      {i>0 && <span className="separator"> · </span>}
      <span className="cutout" data-print={variant==="interests" ? interests[i] : prints.get(name)}>{name}</span>
    </span>)}
  </p>
}
