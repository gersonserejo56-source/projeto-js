const convertButton = document.querySelector(".convert-button")
const coinsSelect = document.querySelector(".coins-select")




function convertValues() {
   const initialScale = document.querySelector(".initial-scale").value
   const coinsValueToConvert = document.querySelector(".coins-value-to-convert")
   const coinsValueConverted = document.querySelector(".coins-value")

   console.log(coinsSelect.value)
   const dolarToday = 5.25
   const euroToday = 5.90
   const libraToday = 6.80
   const bitcoinToday = 134000.00

   if (coinsSelect.value === "euro") {
      coinsValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
         style: "currency",
         currency: "EUR"
      }).format(initialScale / euroToday)
   }
   if (coinsSelect.value === "dolar") {
      coinsValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "USD"
      }).format(initialScale / dolarToday)
   }
   if (coinsSelect.value === "libra") {
      coinsValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
         style: "currency",
         currency: "GBP"
      }).format(initialScale / libraToday)
   }

   if (coinsSelect.value === "bitcoin") {
      coinsValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
         style: "currency",
         currency: "BTC"
      }).format(initialScale / bitcoinToday)
   }

   coinsValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
   }).format(initialScale)
}


function changeCoin() {
   const coinsname = document.getElementById("coins-dolar")
   const coinsImage = document.querySelector(".coins-img")

   if (coinsSelect.value === "dolar") {
      coinsname.innerHTML = "Dólar Americano"
      coinsImage.src = "./assets/estados-unidos (1) 1.png"
   }

   if (coinsSelect.value === "euro") {
      coinsname.innerHTML = "Euro"
      coinsImage.src = "./assets/Euro.png"
   }
   if (coinsSelect.value === "libra") {
      coinsname.innerHTML = "Libra"
      coinsImage.src = "./assets/libra 1.png"
   }

   if (coinsSelect.value === "bitcoin") {
      coinsname.innerHTML = "Bitcoin"
      coinsImage.src = "./assets/bitcoin 1.png"
   }
   convertValues()
}


coinsSelect.addEventListener("change", changeCoin)
convertButton.addEventListener("click", convertValues)
