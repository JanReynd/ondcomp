/* Zet bovenaan een app een link terug naar de startpagina.
   Gebruik: plak deze regel net voor </body> in het index.html-bestand van je app:
   <script src="../../terug.js"></script> */
(() => {
  const start = new URL('./', document.currentScript.src).href;
  const balk = document.createElement('div');
  balk.id = 'ondcomp-terug';
  balk.innerHTML = '<style>#ondcomp-terug{background:#fff;border-bottom:1px solid #C8C8E6;padding:7px 16px;font:500 15px/1.4 Rubik,system-ui,"Segoe UI",sans-serif}#ondcomp-terug a{color:#1E3282;text-decoration:none}#ondcomp-terug a:hover{text-decoration:underline}@media print{#ondcomp-terug{display:none}}</style><a href="' + start + '">← Alle apps onderzoekscompetentie</a>';
  document.body.prepend(balk);
})();
