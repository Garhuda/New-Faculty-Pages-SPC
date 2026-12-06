// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

const facultySearch = document.getElementById("facultySearch");
if (facultySearch) {
    const facultyRows = Array.from(document.querySelectorAll("#facultyTable .faculty-row"));
    const noResultsMessage = document.getElementById("facultySearchNoResults");

    facultySearch.addEventListener("input", () => {
        const searchTerms = facultySearch.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
        let visibleCount = 0;

        facultyRows.forEach((row) => {
            const firstName = row.cells[0].textContent.trim().toLocaleLowerCase();
            const lastName = row.cells[1].textContent.trim().toLocaleLowerCase();
            const matches = searchTerms.every((term) => firstName.includes(term) || lastName.includes(term));

            row.hidden = !matches;
            if (matches) {
                visibleCount++;
            }
        });

        noResultsMessage.hidden = visibleCount > 0;
    });
}
