import {blogPages} from './journal.mjs';
import {journalEnglish} from './posts.mjs';
const brand='B&M Digital Consulting';
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function seoConfig(env=process.env){
 const value=env.BM_SITE_URL||env.SITE_URL||'https://www.bandmdigitalconsulting.com';
 let origin='';
 if(value){const parsed=new URL(value);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.pathname!=='/'||parsed.search||parsed.hash||/^(localhost|127\.|0\.|\[::1\])/.test(parsed.hostname))throw Error('BM_SITE_URL must be the public HTTPS origin, without a path, query or credentials.');origin=parsed.origin}
 const requested=env.BM_INDEXING==='true'||env.BM_INDEXING==='1'||(env.VERCEL_ENV==='production'&&env.BM_INDEXING!=='false');
 if(requested&&!origin)throw Error('Indexing requires BM_SITE_URL (or SITE_URL).');
 return {origin,indexing:Boolean(origin&&requested&&env.VERCEL_ENV!=='preview')};
}
export const commercialPages={
 ...Object.fromEntries(blogPages.map(([path,title,intro])=>[path,{
   fr:[title,intro], en:[journalEnglish[title],journalEnglish[intro]], article:path!=='/blog/'
 }])),
 '/':{fr:['Mise à disposition et encadrement de consultants IT','Développement full stack, data et IA. B&M met des consultants à votre disposition, suit leur intégration et vérifie les livrables avec vous.'],en:['IT staff augmentation and ongoing management','Add full-stack, data and AI specialists to your team. B&M supports onboarding, reviews deliverables and addresses blockers with you.']},
 '/profils-et-squads/':{"fr": ["Consultants IT, équipes dédiées et suivi technique", "Trouvez un développeur full stack, un data engineer ou un ingénieur IA. Votre référent B&M suit l’intégration et les points techniques."], "en": ["IT specialists, dedicated teams and technical support", "Find a full-stack developer, data engineer or AI engineer. Your B&M lead supports onboarding and technical follow-up."]},
 '/solutions-sur-mesure/':{fr:['Développement de solutions digitales sur mesure','Conception et développement d’applications mobiles, plateformes web, SaaS, logiciels métier et solutions IA. Cadrage, méthode agile et transmission.'],en:['Custom Digital Solutions & Software Development','Design and development of mobile apps, web platforms, SaaS, business software and AI solutions. Discovery, agile delivery and documented handover.']},
 '/services/application-mobile/':{fr:['Développement mobile iOS & Android','Créez ou modernisez votre application iOS et Android avec B&M : UX/UI, Flutter ou React Native, API, tests sur appareils et préparation des stores.'],en:['iOS & Android Mobile App Development','Build or modernise your iOS and Android app with B&M: UX/UI, Flutter or React Native, APIs, device testing and app store preparation.'],service:{fr:'Développement d’applications mobiles',en:'Mobile app development'}},
 '/services/application-web-saas/':{fr:['Développement d’applications web & SaaS','Développez votre plateforme web ou SaaS : parcours utilisateurs, espaces clients, rôles, API, paiements et déploiement. Du MVP aux évolutions produit.'],en:['Web Application & SaaS Development','Build your web platform or SaaS: user journeys, customer portals, roles, APIs, payments and deployment. From MVP to ongoing product development.'],service:{fr:'Développement web et SaaS',en:'Web application and SaaS development'}},
 '/services/logiciel-metier/':{fr:['Développement de logiciels métier sur mesure','Simplifiez vos processus avec un logiciel métier sur mesure : suivi, validations, données et intégrations ERP ou CRM. Conçu avec vos utilisateurs.'],en:['Custom Business Software Development','Simplify your workflows with custom business software: tracking, approvals, data and ERP or CRM integrations. Designed with your users.'],service:{fr:'Développement de logiciels métier',en:'Custom business software development'}},
 '/services/intelligence-artificielle/':{fr:['Intégration IA & automatisation métier','Intégrez l’IA à vos outils : assistants documentaires, IA vocale et automatisations. Cadrage des données, prototype, évaluation et contrôles humains.'],en:['AI Integration & Business Automation','Integrate AI into your tools: document assistants, voice AI and automation. Data scoping, prototypes, evaluation and human controls.'],service:{fr:'Intégration de solutions IA',en:'AI solution integration'}},
 '/notre-methode/':{fr:['Méthode agile : du cadrage à la livraison','Découvrez la méthode agile B&M : cadrage, priorisation, itérations, démonstrations, recette et transmission. Des responsabilités et livrables explicites.'],en:['Agile Method: From Discovery to Delivery','Explore B&M’s agile method: discovery, prioritisation, iterations, demonstrations, acceptance testing and handover. Clear roles and deliverables.']},
 '/a-propos/':{"fr": ["B&M à Dubaï, en Europe et en Afrique du Nord", "Découvrez comment B&M Digital Consulting, basée à Dubaï, recherche et accompagne des spécialistes IT en Europe et en Afrique du Nord."], "en": ["B&M in Dubai, Europe and North Africa", "Find out how Dubai-based B&M Digital Consulting sources and supports IT specialists in Europe and North Africa."]},
 '/contact/':{fr:['Contact : votre projet ou votre besoin IT','Présentez votre projet digital ou votre besoin de consultant IT à B&M. Précisez votre contexte pour préparer un échange sur le dispositif adapté.'],en:['Contact: Your Software Project or IT Needs','Tell B&M about your digital project or IT consultant requirements. Share your context to prepare a conversation about the right engagement.']},
};
export function basePath(path){const result=path.replace(/^\/en(?=\/|$)/,'')||'/';return result==='/'?'/':result.replace(/\/$/,'')+'/'}
export function canonicalPath(path,lang='fr'){const base=basePath(path);return lang==='en'?base==='/'?'/en':'/en'+base.slice(0,-1):base==='/'?'/':base.slice(0,-1)}
export function canIndex(path){return Boolean(commercialPages[basePath(path)])}
export function renderSEO({path,title,description,locale='fr',noindex=false},config=seoConfig()){
 const base=basePath(path),record=commercialPages[base];const meta=record?.[locale]||[title,description];
 const fullTitle=`${meta[0]} | ${brand}`,index=config.indexing&&canIndex(base)&&!noindex;
 const url=config.origin+canonicalPath(base,locale);const image=config.origin+`/assets/opengraph-${locale}.png`;
 const tags=[`<title>${escape(fullTitle)}</title>`,`<meta name="description" content="${escape(meta[1])}">`,`<meta name="robots" content="${index?'index,follow,max-image-preview:large':'noindex,follow'}">`,`<meta property="og:title" content="${escape(fullTitle)}">`,`<meta property="og:description" content="${escape(meta[1])}">`,`<meta property="og:type" content="${record?.article?'article':'website'}">`,`<meta property="og:site_name" content="${brand}">`,`<meta property="og:locale" content="${locale==='en'?'en_GB':'fr_FR'}">`,`<meta property="og:locale:alternate" content="${locale==='en'?'fr_FR':'en_GB'}">`,`<meta name="twitter:card" content="summary_large_image">`];
 if(config.origin){tags.push(`<link rel="canonical" href="${escape(url)}">`,`<meta property="og:url" content="${escape(url)}">`,`<meta property="og:image" content="${escape(image)}">`,`<meta property="og:image:width" content="1200">`,`<meta property="og:image:height" content="630">`,`<meta property="og:image:alt" content="${locale==='en'?'B&M Digital Consulting — IT consultants and custom software development':'B&M Digital Consulting — consultants IT et développement sur mesure'}">`);
  if(record)for(const lang of ['fr','en'])tags.push(`<link rel="alternate" hreflang="${lang}" href="${escape(config.origin+canonicalPath(base,lang))}">`);
  if(record)tags.push(`<link rel="alternate" hreflang="x-default" href="${escape(config.origin+canonicalPath(base,'fr'))}">`);
  if(record){const organization={'@type':'Organization','@id':config.origin+'/#organization',name:brand,url:config.origin+'/',logo:{'@type':'ImageObject',url:config.origin+'/assets/brand-logo.svg'}};const website={'@type':'WebSite','@id':config.origin+'/#website',url:config.origin+'/',name:brand,inLanguage:['fr','en'],publisher:{'@id':organization['@id']}};const webpage={'@type':base==='/contact/'?'ContactPage':base==='/a-propos/'?'AboutPage':'WebPage','@id':url+'#webpage',url,name:meta[0],description:meta[1],inLanguage:locale,isPartOf:{'@id':website['@id']},about:{'@id':organization['@id']}};const graph=[organization,website,webpage];
   if(base!=='/'){const items=[{'@type':'ListItem',position:1,name:locale==='en'?'Home':'Accueil',item:config.origin+canonicalPath('/',locale)}];if(record.article)items.push({'@type':'ListItem',position:2,name:'Blog',item:config.origin+canonicalPath('/blog/',locale)});if(record.service)items.push({'@type':'ListItem',position:2,name:locale==='en'?'Custom solutions':'Solutions sur mesure',item:config.origin+canonicalPath('/solutions-sur-mesure/',locale)});items.push({'@type':'ListItem',position:items.length+1,name:record.service?.[locale]||meta[0],item:url});graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:items});webpage.breadcrumb={'@id':url+'#breadcrumb'}}
   if(record.article)graph.push({'@type':'BlogPosting',headline:meta[0],description:meta[1],inLanguage:locale,url,author:{'@id':organization['@id']},publisher:{'@id':organization['@id']},mainEntityOfPage:{'@id':webpage['@id']}});
   if(record.service)graph.push({'@type':'Service','@id':url+'#service',name:record.service[locale],serviceType:record.service[locale],url,description:meta[1],provider:{'@id':organization['@id']},mainEntityOfPage:{'@id':webpage['@id']}});
   tags.push(`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`);
  }
 }
 return '<!--seo:start-->'+tags.join('')+'<!--seo:end-->';
}
export function sitemapPages(config=seoConfig()){
 const urls=config.indexing?Object.keys(commercialPages).flatMap(path=>['fr','en'].map(lang=>`<url><loc>${escape(config.origin+canonicalPath(path,lang))}</loc></url>`)):[];
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>\n';
}
export function robots(config=seoConfig()){
 if(!config.indexing)return 'User-agent: *\nDisallow: /\n';
 return `User-agent: *\nAllow: /\nDisallow: /api/\nAllow: /api/content.php?action=media\n\nSitemap: ${config.origin}/sitemap.xml\n`;
}

export function sitemap(config=seoConfig()){if(!config.indexing)return sitemapPages(config);return '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/sitemap-pages.xml'].map(path=>'<sitemap><loc>'+escape(config.origin+path)+'</loc></sitemap>').join('')+'</sitemapindex>\n'}
