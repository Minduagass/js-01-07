const loadCryptos = async () => {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1"
  );

  const cryptos = await response.json();
  console.log(cryptos);

  cryptos.sort((a, b) => a.name.localeCompare(b.name));

  const cryptoWrapper = document.getElementById("crypto-wrapper");
  cryptos.forEach((coin) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerText = `${coin.name}\n Price: $${coin.current_price}`;

    if (coin.current_price > 100) card.classList.add("gold");
    else card.classList.add("silver");

    card.addEventListener("click", () =>
      console.log(coin.name, coin.current_price)
    );

    cryptoWrapper.append(card);
  });
};

loadCryptos();
