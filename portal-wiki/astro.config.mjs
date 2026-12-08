import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export default defineConfig({site:'https://pedromaintenance.github.io',base:'/monstros-carcaca/enciclopedia',outDir:'../.public-pages/enciclopedia',integrations:[starlight({title:'Enciclopédia de Golzdov',defaultLocale:'root',locales:{root:{label:'Português',lang:'pt-BR'}},sidebar:[{label:'Introdução',slug:'inicio'},{label:'Entidades',autogenerate:{directory:'entidades'}}],customCss:['./src/wiki.css'],pagefind:false})]});
