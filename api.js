async function obtenerCripto() {
  const criptoInput = document.getElementById('cripto').value.toLowerCase();
  const criptos = criptoInput.split(",").map(c => c.trim()); 
  const apikey = "CG-a5XmBWE7zeATt5nNYP4iDK3K";

  let resultadoHTML = "";

  for (const cripto of criptos) {
    const url = `https://api.coingecko.com/api/v3/coins/${cripto}?x_cg_demo_api_key=${apikey}`;

    try {
      const respuesta = await fetch(url);
      const datos = await respuesta.json();

      if (!datos || !datos.market_data) {
        resultadoHTML += `<p>ERROR! moneda no válida ${cripto}</p>`;
        continue;
      }

      resultadoHTML += `
        <h2>${datos.name}</h2>
        <img src="${datos.image.small}" alt="${datos.name}">
        <p>Precio: $${datos.market_data.current_price.usd}</p>
        <p>Variación 24h: ${datos.market_data.price_change_percentage_24h.toFixed(2)}%</p>
        <p>Capitalización de mercado: $${datos.market_data.market_cap.usd.toLocaleString()}</p>
        <p>Volumen 24h: $${datos.market_data.total_volume.usd.toLocaleString()}</p>
        <p>Ranking: #${datos.market_cap_rank}</p>
        <hr>
      `;
    } catch (error) {
      console.error("ERROR! datos no encontrados", error);
      resultadoHTML += `<p>Error al obtener datos de ${cripto}</p>`;
    }
  }

  document.getElementById("resultado").innerHTML = resultadoHTML;
}
