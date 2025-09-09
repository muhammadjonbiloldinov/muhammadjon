// html selections 
const elcardtemplate = document.getElementById("cardtemplate");
const elcontainer = document.getElementById("container");
const elloading = document.getElementById("loading");
const elerror = document.getElementById("error");

  // fetch 
fetch("https://json-api.uz/api/project/fn43/cars")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    uichanger(res.data);
  })
  .catch(() => {
    console.log("bratishka xato qilayabsan kodingni yana bir bor ");
    elerror.classList.remove("hidden");
  })
  .finally(() => {
    elloading.remove();
  });

    //  fitter 
function uichanger(todos) {
  todos.forEach((element) => {
    const clone = elcardtemplate.cloneNode(true).content;
    const eltitle = clone.querySelector("h2");
    const eldescription = clone.querySelector("p");
    const elbutton = clone.querySelector("button");
    const elprice = clone.querySelector("h4");
    eltitle.innerText = element.name;
    eldescription.innerText = element.description;
    elbutton.innerText = element.brand;
    elprice.innerText = element.price;
    elcontainer.append(clone);
  });
}