export const origin = 'https://tomilomi.github.io'
export const paths = {en:'/', es:'/es/'}
export const profiles = {
  linkedin:'https://www.linkedin.com/in/tomas-aparicio/',
  github:'https://github.com/Tomilomi',
}

const copy = {
  en: {
    title:'Information Systems Engineering Student | Technology Consulting & Solution Design',
    description:'Advanced Information Systems Engineering student with experience in technology consulting, business analysis and solution design.',
    locale:'en_US',
  },
  es: {
    title:'Estudiante avanzado de Ingeniería en Sistemas de Información | Consultoría tecnológica y diseño de soluciones',
    description:'Estudiante avanzado de Ingeniería en Sistemas de Información con experiencia en consultoría tecnológica, análisis de negocio y diseño de soluciones.',
    locale:'es_AR',
  },
}

export function metadata(lang) {
  const {title, description, locale} = copy[lang]
  const url = origin + paths[lang]
  const og = {
    title, description, type:'website', url, locale,
    image:origin + '/social/portfolio-' + lang + '.png',
    'image:alt':'Tomás Aparicio · ' + title,
    'image:width':'1200', 'image:height':'630', 'image:type':'image/png',
  }
  return {title, description, url, og}
}

export function structuredData(lang, profile) {
  const {url, description} = metadata(lang)
  return {
    '@context':'https://schema.org', '@type':'ProfilePage', url, inLanguage:lang,
    mainEntity:{
      '@type':'Person', '@id':origin+'/#person', name:'Tomás Aparicio',
      url, description, sameAs:Object.values(profiles),
      affiliation:{'@type':'CollegeOrUniversity', name:profile.edu1},
      knowsAbout:Object.values(profile.groups).flat().map(item=>item.name),
    },
  }
}
