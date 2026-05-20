async function getQuote() {

    try {

        const response = await fetch("https://dummyjson.com/quotes/random");

        const data = await response.json();

        document.getElementById("quote").innerText =
            data.quote + " — " + data.author;

    }

    catch(error) {

        console.log("Error fetching quote");

    }
}