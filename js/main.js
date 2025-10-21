var siteName = document.getElementById("bName");
var siteUrl = document.getElementById("bUrl");
var alertName = document.getElementById("alertName");
var alertUrl = document.getElementById("alertUrl");
var allBookmarks = [];

if (localStorage.getItem("bookmarks") != null) {
    allBookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    displayBookmarks();
}

function addBookmark() {
    if (validateName() && validateUrl()) {
        var bookmark = {
            name: siteName.value,
            url: siteUrl.value,
        };
        allBookmarks.push(bookmark);
        localStorage.setItem("bookmarks", JSON.stringify(allBookmarks));
        clearData();
        displayBookmarks();
    }
}

function clearData() {
    siteName.value = "";
    siteUrl.value = "";
    siteName.classList.remove("is-valid", "is-invalid");
    siteUrl.classList.remove("is-valid", "is-invalid");
}

function displayBookmarks() {
    var cartona = "";
    for (var i = 0; i < allBookmarks.length; i++) {
        cartona += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${allBookmarks[i].name}</td>
                    <td>
                        <a href="${allBookmarks[i].url}" target="_blank" class="btn btn-success text-white">
                            <i class="fa-solid fa-eye me-1"></i> Visit
                        </a>
                    </td>
                    <td>
                        <button onclick="deleteBookmark(${i})" class="btn btn-danger text-white">
                            <i class="fa-solid fa-trash-can me-1"></i> Delete
                        </button>
                    </td>
                </tr>`;
    }
    document.getElementById("tData").innerHTML = cartona;
}

function deleteBookmark(index) {
    allBookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(allBookmarks));
    displayBookmarks();
}

siteName.addEventListener("blur", validateName);
siteUrl.addEventListener("blur", validateUrl);

function validateName() {
    var regexName = /^[A-Za-z]{3,}$/;
    if (regexName.test(siteName.value)) {
        siteName.classList.add("is-valid");
        siteName.classList.remove("is-invalid");
        alertName.classList.replace("d-block", "d-none");
        return true;
    } else {
        siteName.classList.add("is-invalid");
        siteName.classList.remove("is-valid");
        alertName.classList.replace("d-none", "d-block");
        return false;
    }
}

function validateUrl() {
    var regexUrl = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9\-]+(\.[a-zA-Z]{2,})+$/;
    if (regexUrl.test(siteUrl.value)) {
        siteUrl.classList.add("is-valid");
        siteUrl.classList.remove("is-invalid");
        alertUrl.classList.replace("d-block", "d-none");
        return true;
    } else {
        siteUrl.classList.add("is-invalid");
        siteUrl.classList.remove("is-valid");
        alertUrl.classList.replace("d-none", "d-block");
        return false;
    }
}