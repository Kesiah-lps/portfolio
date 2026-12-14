// Page « / » : choisit la langue du navigateur puis redirige (fonctionne en statique).
export default function Index() {
  const script = `(function(){var l=(navigator.language||'en').toLowerCase().indexOf('fr')===0?'fr':'en';try{var s=localStorage.getItem('lang');if(s==='fr'||s==='en')l=s}catch(e){}location.replace('/'+l+'/'+location.hash)})();`;
  return (
    <>
      <meta httpEquiv="refresh" content="1; url=/en/" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <main style={{ padding: 40, fontFamily: "system-ui", color: "#E6E8EE", background: "#07080D", minHeight: "100vh" }}>
        <p>Kesiah Lopes · <a href="/en/">English</a> · <a href="/fr/">Français</a></p>
      </main>
    </>
  );
}
