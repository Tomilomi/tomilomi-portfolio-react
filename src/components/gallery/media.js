import {asset} from '../../data/art'
const chat = 'https://github.com/Tomilomi/chat-collab-react/blob/52f9bea4368e638bb57734c273aa1511e8d9e160/assets/'
const cats = 'https://github.com/Tomilomi/daily-cat/blob/92ec70c1ddae91863c89e2dccfc4f2a0a0e9384a/public/'

export const media = [
  {
    projectId:'chat-dotnet',order:1,path:'login.png',source:chat+'login.png',
    description:{es:'Inicio de sesión',en:'Sign in'},
    alt:{es:'Formulario de acceso con usuario y contraseña',en:'Login form with username and password fields'}
  },
  {
    projectId:'chat-dotnet',order:2,path:'chathub.png',source:chat+'chathub.png',
    description:{es:'Sala de chat',en:'Chat room'},
    alt:{es:'Mensajes de prueba en la sala general y panel de usuarios',en:'Test messages in the general room and user panel'}
  },
  {
    projectId:'chat-dotnet',order:3,path:'moderation.png',source:chat+'moderation.png',
    description:{es:'Moderación',en:'Moderation'},
    alt:{es:'Menú de moderación abierto sobre una conversación',en:'Moderation menu open over a conversation'}
  },
  {
    projectId:'daily-cats',order:1,path:'preview-darkmode.png',source:cats+'preview-darkmode.png',
    description:{es:'Vista oscura',en:'Dark view'},
    alt:{es:'Gato del día sobre cuadrícula oscura con cuenta atrás',en:'Daily cat on a dark grid with a countdown'}
  },
  {
    projectId:'daily-cats',order:2,path:'preview.png',source:cats+'preview.png',
    description:{es:'Vista clara',en:'Light view'},
    alt:{es:'Gato del día sobre cuadrícula clara con cuenta atrás',en:'Daily cat on a light grid with a countdown'}
  }
].map(item=>({...item,path:asset(item.path)})).filter(item=>item.path)
