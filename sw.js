// Gerado por montar.js a partir de src/sw.js.
// Com internet, pega sempre a versão nova; sem internet (ou rede travada), abre o que está guardado no celular.
const VERSAO = 'drivecombat-dc5f9e0ff7b5';
const ARQUIVOS = ["./","index.html","manifest.webmanifest","ativos/app/aba-64.png","ativos/app/apple-180.png","ativos/app/icone-192.png","ativos/app/icone-512.png","ativos/app/mascara-192.png","ativos/app/mascara-512.png","ativos/bark_brown_02_cor.jpg","ativos/bark_brown_02_normal.jpg","ativos/brown_planks_03_cor.jpg","ativos/brown_planks_03_normal.jpg","ativos/cabeca.glb","ativos/carro_brasa.glb","ativos/carro_casco.glb","ativos/carro_corvo.glb","ativos/carro_escaravelho.glb","ativos/carro_leviata.glb","ativos/carro_mamute.glb","ativos/carro_onca.glb","ativos/carro_vendaval.glb","ativos/ceu.jpg","ativos/cliff_side_cor.jpg","ativos/cliff_side_normal.jpg","ativos/corvo_estatua.glb","ativos/grey_roof_tiles_02_cor.jpg","ativos/grey_roof_tiles_02_normal.jpg","ativos/japanese_stone_wall_cor.jpg","ativos/japanese_stone_wall_normal.jpg","ativos/longe_carro_brasa.glb","ativos/longe_carro_casco.glb","ativos/longe_carro_corvo.glb","ativos/longe_carro_escaravelho.glb","ativos/longe_carro_leviata.glb","ativos/longe_carro_mamute.glb","ativos/longe_carro_onca.glb","ativos/longe_carro_vendaval.glb","ativos/longe_piloto_bruto.glb","ativos/longe_piloto_kael.glb","ativos/longe_piloto_mey.glb","ativos/longe_piloto_morvan.glb","ativos/longe_piloto_neva.glb","ativos/longe_piloto_umbra.glb","ativos/longe_piloto_yara.glb","ativos/longe_piloto_zahir.glb","ativos/mossy_rock_cor.jpg","ativos/mossy_rock_normal.jpg","ativos/onca_estatua.glb","ativos/piloto_bruto.glb","ativos/piloto_kael.glb","ativos/piloto_mey.glb","ativos/piloto_morvan.glb","ativos/piloto_neva.glb","ativos/piloto_umbra.glb","ativos/piloto_yara.glb","ativos/piloto_zahir.glb","ativos/rock_face_03_cor.jpg","ativos/rock_face_03_normal.jpg","ativos/som/canion.mp3","ativos/som/mata.mp3","ativos/som/menu.mp3","ativos/som/mosteiro.mp3","ativos/som/pantano.mp3","ativos/som/pico.mp3","ativos/som/poco.mp3","ativos/som/ponte.mp3","ativos/som/vale.mp3","ativos/telas/carrinho0.webp","ativos/telas/carrinho1.webp","ativos/telas/carrinho2.webp","ativos/telas/carrinho3.webp","ativos/telas/carrinho4.webp","ativos/telas/carrinho5.webp","ativos/telas/carrinho6.webp","ativos/telas/carrinho7.webp","ativos/telas/garagem.jpg","ativos/telas/ilha.jpg","ativos/telas/mapa0.jpg","ativos/telas/mapa1.jpg","ativos/telas/mapa2.jpg","ativos/telas/mapa3.jpg","ativos/telas/mapa4.jpg","ativos/telas/mapa5.jpg","ativos/telas/mapa6.jpg","ativos/telas/mapa7.jpg","ativos/telas/menu-vazio.jpg","ativos/telas/menu.jpg","ativos/telas/rosto0.jpg","ativos/telas/rosto1.jpg","ativos/telas/rosto2.jpg","ativos/telas/rosto3.jpg","ativos/telas/rosto4.jpg","ativos/telas/rosto5.jpg","ativos/telas/rosto6.jpg","ativos/telas/rosto7.jpg","ativos/weathered_brown_planks_cor.jpg","ativos/weathered_brown_planks_normal.jpg"];

self.addEventListener('install', e => e.waitUntil((async () => {
  const guardado = await caches.open(VERSAO);
  await Promise.all(ARQUIVOS.map(a => guardado.add(new Request(a, { cache: 'no-cache' }))));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // o endereço é o mesmo dos outros jogos do dono: apagar só o que é deste
  for (const nome of await caches.keys()) if (nome.startsWith('drivecombat-') && nome !== VERSAO) await caches.delete(nome);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const pedido = e.request;
  if (pedido.method !== 'GET' || !pedido.url.startsWith(self.registration.scope)) return;
  const guardado = async () => (await caches.open(VERSAO)).match(pedido, { ignoreSearch: true });
  const rede = fetch(pedido, { cache: 'no-cache' }).then(resposta => {
    if (resposta.status === 200) { const copia = resposta.clone(); caches.open(VERSAO).then(c => c.put(pedido, copia)).catch(() => {}); }
    return resposta;
  });
  e.waitUntil(rede.catch(() => {}));
  const demora = new Promise(pronto => setTimeout(pronto, 4000)).then(async () => (await guardado()) || rede);
  e.respondWith(Promise.race([rede, demora]).catch(async () => (await guardado()) || Response.error()));
});
