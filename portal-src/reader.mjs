import mermaid from 'mermaid';
if(document.querySelector('.mermaid')){mermaid.initialize({startOnLoad:false,securityLevel:'strict',theme:'dark'});mermaid.run({querySelector:'.mermaid'}).catch(e=>console.warn('Diagrama preservado como texto',e))}
