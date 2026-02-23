const https = require('https');

export default async function handler(req, res) {
  // Obtener la URL del canal de los parámetros de la query
  const url = req.query.url;
  const keyId = req.query.keyId;
  const key = req.query.key;

  if (!url) {
    return res.status(400).send('Falta el parámetro "url"');
  }

  // Construir la URL final con las llaves DRM
  const finalUrl = `${url}?clearKey.keyId=${keyId}&clearKey.key=${key}`;

  // Hacer la petición al servidor de origen
  https.get(finalUrl, (stream) => {
    // Establecer el tipo de contenido para que el reproductor sepa que es un archivo de video
    res.setHeader('Content-Type', 'application/dash+xml');
    
    // Pasar los datos del stream al cliente
    stream.pipe(res);
  }).on('error', (err) => {
    console.error(err);
    res.status(500).send('Error al obtener el canal');
  });
};