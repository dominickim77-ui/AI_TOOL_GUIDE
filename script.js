let allTools = [];

fetch("tools.json")
    .then(response => response.json())
    .then(data => {
        allTools = data;
        displayTools(allTools);
    });

function displayTools(tools) {
    const toolList = document.getElementById("tool-list");

    toolList.innerHTML = "";

    tools.forEach(tool => {
        const card = document.createElement("div");
        card.className = "tool-card";

        card.innerHTML = `
    <h2>${tool.name}</h2>
    <p>${tool.description}</p>
    <button class="more-btn">MORE INFO</button>
    <p class="more-text" style="display: none;">${tool.more}</p>
        `;

        const moreButton = card.querySelector(".more-btn");
        const moreText = card.querySelector(".more-text");

        moreButton.addEventListener("click", () => {
            if (moreText.style.display === "none") {
                moreText.style.display = "block";
                moreButton.textContent = "CLOSE";
            } else {
                moreText.style.display = "none";
                moreButton.textContent = "MORE INFO";
            }
            });

            toolList.appendChild(card);
        });
    }

const filterButtons = document.querySelectorAll(".filters button");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;

            if (category === "all") {
                displayTools(allTools);
            } else {
                const filteredTools = allTools.filter(tool => {
                    return tool.category === category;
                });

                displayTools(filteredTools);
            }
        });
    });

    const searchInput = document.getElementById("search-input");

    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase();

        const searchedTools = allTools.filter(tool => {
            return tool.name.toLowerCase().includes(searchText);
        });

        displayTools(searchedTools);
    });