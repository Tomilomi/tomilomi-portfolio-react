export const projects = [
    {
        id: "chat-dotnet",
        name: "Chat Collab",
        keys: {
            summary: "dotnetSummary",
        },
        links: [
            { labelKey: "backendRepo", url: "https://github.com/Tomilomi/chat-in-realtime-collab" },
            { labelKey: "frontendRepo", url: "https://github.com/Tomilomi/chat-collab-react" },
        ],
        tags: [".NET", "ASP.NET Core", "SignalR", "PostgreSQL", "EF Core", "JWT", "React"],
    },
    {
        id: "chat-realtime",
        name: "Real Time Chat",
        keys: {
            summary: "chatSummary",
        },
        links: [
            { labelKey: "backendRepo", url: "https://github.com/Tomilomi/chat-backend" },
            { labelKey: "frontendRepo", url: "https://github.com/Tomilomi/chat-react-front" },
        ],
        tags: ["Node.js", "Express", "React", "Sequelize", "SQL Server", "JWT", "Multer"],
    },
    {
        id: "daily-cats",
        name: "Daily Cats",
        keys: {
            summary: "catsSummary",
        },
        links: [
            { labelKey: "repoLabel", url: "https://github.com/Tomilomi/daily-cat" },
        ],
        tags: ["Node.js", "Express", "CORS"],
    },
];
