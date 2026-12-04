// Solo las imágenes de muestra originales se sustituyen por las fotos del catálogo.
const fotos = new Map([
  ["https://placehold.co/600x400/FDE68A/7C2D12?text=Trompo%20de%20madera", "/juguetes/trompo-de-madera-clasico.webp"],
  ["https://placehold.co/600x400/FDE68A/7C2D12?text=Yoyo%20luminoso", "/juguetes/yoyo-luminoso.webp"],
  ["https://placehold.co/600x400/FBCFE8/831843?text=Osito%20Bruno", "/juguetes/osito-de-peluche-bruno.webp"],
  ["https://placehold.co/600x400/FBCFE8/831843?text=Llama%20de%20peluche", "/juguetes/llama-de-peluche-andina.webp"],
  ["https://placehold.co/600x400/BFDBFE/1E3A8A?text=Bloques%20120%20piezas", "/juguetes/bloques-de-construccion-120-piezas.webp"],
  ["https://placehold.co/600x400/BFDBFE/1E3A8A?text=Set%20de%20rob%C3%B3tica", "/juguetes/set-de-ingenieria-robotica.webp"],
  ["https://placehold.co/600x400/BBF7D0/14532D?text=Rompecabezas%20del%20Per%C3%BA", "/juguetes/rompecabezas-del-peru-500-piezas.webp"],
  ["https://placehold.co/600x400/BBF7D0/14532D?text=%C3%81baco%20de%20colores", "/juguetes/abaco-de-colores.webp"],
  ["https://placehold.co/600x400/FED7AA/7C2D12?text=Carro%20a%20control%20remoto", "/juguetes/carro-a-control-remoto-todoterreno.webp"],
  ["https://placehold.co/600x400/FED7AA/7C2D12?text=Tren%20de%20madera", "/juguetes/tren-de-madera-con-vias.webp"],
  ["https://placehold.co/600x400/DDD6FE/4C1D95?text=Ludo%20familiar", "/juguetes/ludo-familiar.webp"],
  ["https://placehold.co/600x400/DDD6FE/4C1D95?text=Ajedrez%20de%20madera", "/juguetes/ajedrez-de-madera.webp"],
]);

export function imagenJuguete(url: string): string {
  return fotos.get(url) ?? url;
}
