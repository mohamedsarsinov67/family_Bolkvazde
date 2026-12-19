const imposter = document.getElementById("imposter");
const woman = document.getElementById("woman");
const cucumber = document.getElementById("cucumber");
const category = document.getElementById("category");
const from = document.getElementById("from");
const before = document.getElementById("before");
const search = document.getElementById("search");
const quest = document.getElementById("questionnaire");

let Filt = [];

const lest = [
    {
        name: "GoShati",
        src: "goshati.webp",
        state: "особо опасен",
        feature: "худоващый и туповатый, не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 3
    },
    {
        name: "Sofati",
        src: "sofati.webp",
        state: "idk",
        feature: "idk",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 1
    },
    {
        name: "GoSha",
        src: "ILL.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 2
    },
    {
        name: "GoSha",
        src: "broodmother.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 2
    },
    {
        name: "GoSha",
        src: "larp sahur.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 3
    },
    {
        name: "GoSha",
        src: "No Larp No Life.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 1
    },
    {
        name: "GoSha",
        src: "Брадики.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 2
    },
    {
        name: "GoSha",
        src: "Фулл хаус.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 3
    },
    {
        name: "GoSha",
        src: "Велясик 333.jfif",
        state: "особо опасен",
        feature: "худоващый и туповатый не может связать 2 слов",
        reason: "ломает шмотки по кд",
        class: "real",
        category: "",
        power: 1
    }
];

function Renderclass() {
    quest.innerHTML = "";

    Filt = lest.filter((el) => {
        const ByCategory = el.category === category.value || category.value === "";
        const BySearch = el.name.toLowerCase().includes(search.value.toLowerCase());

        const fromVal = from.value.trim();
        const ByFrom = fromVal === "" || el.power >= Number(fromVal);

        const beforeVal = before.value.trim();
        const ByBefore = beforeVal === "" || el.power <= Number(beforeVal);

        const anyChecked = imposter.checked || woman.checked || cucumber.checked;
        let ByCheckboxes = true;

        if (anyChecked) {
            ByCheckboxes =
                (imposter.checked && el.power === 3) ||
                (woman.checked && el.power === 2) ||
                (cucumber.checked && el.power === 1);
        }

        return ByCategory && BySearch && ByFrom && ByBefore && ByCheckboxes;
    });

    Filt.forEach((pr) => {
        const li = document.createElement('li');
        li.innerHTML = `<img src="${pr.src}" alt="${pr.name}" width="150">
            <h3>${pr.name}</h3>
            <p>Статус: ${pr.state}</p>
            <p>Особенность: ${pr.feature}</p>
            <p>Причина: ${pr.reason}</p>
            <p>Класс: ${pr.class}</p>
            <p>Мощность: ${pr.power}</p>`;
        quest.append(li);
    });
}

search.addEventListener("input", Renderclass);
category.addEventListener("change", Renderclass);
from.addEventListener("input", Renderclass);
before.addEventListener("input", Renderclass);
imposter.addEventListener("change", Renderclass);
woman.addEventListener("change", Renderclass);
cucumber.addEventListener("change", Renderclass);

Renderclass();