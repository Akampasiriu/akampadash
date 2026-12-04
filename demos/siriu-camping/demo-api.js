/* Demonstração pública desativada até a migração do backend. */
/* Nenhum cadastro, credencial ou dado de sessão foi incluído. */
(function () {
  const originalFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = String(input && input.url || input);
    if (/\/webhook\//.test(url)) {
      return Promise.resolve(new Response(JSON.stringify({ok:false,message:'Demonstração indisponível durante a migração.'}), {status:503,headers:{'Content-Type':'application/json'}}));
    }
    return originalFetch(input, init);
  };
})();