fetch("./data/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col">
          <div class="d-flex flex-column m-1 p-1 border bg-body" style="width: min-content;">
            <img src="${person.photo}" class="card-img people" alt="${person.alt}">
            <div class="card-body">
              <p class="card-subtitle text-secondary">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a><br>
              <a href="${person.siteUrl}" target="_blank">Страница</a>
              ${person.work1 ? `<br><a href="${person.work1}">Контрольная 1</a> | <a href="${person.work2}">Контрольная 2</a>` : ""}
            </div>
          </div>
        </div>`)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));
