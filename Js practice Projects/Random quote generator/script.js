// const quotee = document.querySelector(".quote");
// const quoteBtn = document.querySelector(".get-quoteBtn");

// setInterval(() => {
//     const getQuote = async () => {
//         try {
//             const res = await fetch("https://quoteslate.vercel.app/api/quotes/random");
//             if (!res.ok) throw new Error(`Request failed: ${res.status}`);
//             const { quote, author } = await res.json();
//             quotee.textContent = `"${quote}" — ${author}`;
//         } catch (err) {
//             quotee.textContent = `${"Error fetching quote."} , ${err}`;
//             console.log.error;
//         }
//     };
//     getQuote();
// }, 1000);

// quoteBtn.addEventListener("click",getQuote);


// const quotee = document.querySelector(".quote");
// const quoteBtn = document.querySelector(".get-quoteBtn");

// const getQuote = async () => {
//   try {
//     const res = await fetch("https://quoteslate.vercel.app/api/quotes/random");
//     if (!res.ok) throw new Error(`Request failed: ${res.status}`);
//     const { quote, author } = await res.json();
//     quotee.textContent = `"${quote}" — ${author}`;
//   } catch (err) {
//     quotee.textContent = `Error fetching quote: ${err}`;
//     console.error(err);
//   }
// };

// // Auto-refresh every second
// setInterval(getQuote, 1000);

// // Or get new quote on button click
// quoteBtn.addEventListener("click", getQuote);





// const quotee = document.querySelector(".quote");
// const quoteBtn = document.querySelector(".get-quoteBtn");

// const getQuote = async () => {
//   try {
//     const res = await fetch("https://zenquotes.io/api/random");
//     if (!res.ok) throw new Error(`Request failed: ${res.status}`);
//     const { quote, author } = await res.json();
//     quotee.textContent = `"${quote}" — ${author}`;
//   } catch (err) {
//     quotee.textContent = `Error fetching quote: ${err}`;
//     console.error(err);
//   }
// };

// // ✅ Load **one quote** when page loads
// getQuote();

// // ✅ New quote **only** when button is clicked
// quoteBtn.addEventListener("click", getQuote);


const quotee = document.querySelector(".quote");
const quoteBtn = document.querySelector(".get-quoteBtn");

const getQuote = async () => {
  try {
    const res = await fetch("https://zenquotes.io/api/random");
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const data = await res.json();  // This is an array!
    const quote = data[0].q;
    const author = data[0].a;
    quotee.textContent = `"${quote}" — ${author}`;
  } catch (err) {
    quotee.textContent = `Error fetching quote: ${err}`;
    console.error(err);
  }
};

// ✅ Load one quote on page load
getQuote();

// ✅ Get new quote only when button clicked
quoteBtn.addEventListener("click", getQuote);
