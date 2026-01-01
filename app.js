const apiKey = 'efdf87f7c7c2415fb77e628e7b0b412e';

const blogContainer = document.getElementById('blog-container');
const searchFeild = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');

async function fetchRandomNews() {
    try {
        const apiUrl = `https://newsapi.org/v2/everything?q=tesla&
        https://newsapi.org/v2/top-headlines?country=us&
        pageSize=300&apikey=${apiKey}`
        const response = await fetch(apiUrl)
        const data = await response.json()
        return data.articles;

    } catch (error) {
        console.error("Error fetching random news",
            error)
        return []
    }
}

searchButton.addEventListener("click", async () => {
    const qurey = searchFeild.value.trim()
    if (qurey !== "") {
        try {
            const articles = await fetchNewsQurey
                (qurey)
            displayBlogs(articles)
        } catch (error) {
            console.log("Error fetching news by qurey", error)
        }
    }
})

async function fetchNewsQurey(qurey) {
    try {
        const apiUrl = `https://newsapi.org/v2/everything?q=${qurey}&
        pageSize=300&apikey=${apiKey}`
        const response = await fetch(apiUrl)
        const data = await response.json()
        return data.articles;

    } catch (error) {
        console.error("Error fetching random news",
            error)
        return []
    }
}

function displayBlogs(articles) {
    blogContainer.innerHTML = "";
    articles.forEach((article) => {
        const blogCard = document.createElement("div");
        blogCard.classList.add("blog-card");

        const img = document.createElement("img");
        img.src = article.urlToImage;
        img.alt = article.title;

        const title = document.createElement("h2");

        const truncatedTitle = article.title.length > 30 ?
            article.title.slice(0, 30) + "...."
            : article.title;
        title.textContent = truncatedTitle;

        const descrition = document.createElement("p");
        descrition.textContent = article.descrition;


        blogCard.appendChild(img);
        blogCard.appendChild(title);
        blogCard.appendChild(descrition);
        blogCard.addEventListener("click", () => {
            window.open(article.url, "_blank");
        });
        blogContainer.appendChild(blogCard);
    });
}

(async () => {
    try {
        const articles = await fetchRandomNews();
        displayBlogs(articles);

    } catch (error) {
        console.error("Error fetching random news", error);
    }
})();