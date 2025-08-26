/******/ (() => { // webpackBootstrap
/*!*************************************!*\
  !*** ./src/gh-viewer-block/view.js ***!
  \*************************************/
document.addEventListener("DOMContentLoaded", () => {
  const blocks = document.querySelectorAll(".wp-block-create-block-gh-viewer-block");
  blocks.forEach(block => {
    const username = block.dataset.username;
    const container = block.querySelector(".gh-repo-list");
    const repoCount = block.dataset.repocount;
    const lightModeAttr = block.dataset.lightmode;
    const isLightMode = lightModeAttr === "true" || lightModeAttr === "1";
    if (!username) {
      container.textContent = "No GitHub username set.";
      return;
    }
    if (!isLightMode) {
      container.classList.add("gh-dark-mode");
    }
    fetch(`https://api.github.com/users/${username}/repos`).then(res => res.json()).then(repos => {
      const displayCount = Math.min(repos.length, repoCount);
      const repoLabel = displayCount === 1 ? "repo" : "repos";
      container.innerHTML = `<div class="gh-repo-card-title">Displaying ${displayCount} ${repoLabel} for ${username}</div>` + repos.slice(0, displayCount).map(repo => `
							<div class="gh-repo-card">
								<h3> <a href="${repo.html_url}" target="_blank">${repo.full_name} </a> </h3>
                                <p>${repo.description || ""}</p>
                                <p>
                                    ⭐ Stars:${repo.stargazers_count} | 
                                    🍴 Forks: ${repo.forks_count} | 
                                    👀 Watchers: ${repo.watchers_count}
                                </p>
							</div>
						`).join("");
    }).catch(err => {
      console.error(err);
      container.textContent = "Error loading repos.";
    });
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map