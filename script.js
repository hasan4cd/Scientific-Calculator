let show = document.getElementById("show");

function clickBtn(value) {
  show.value += value;
}

function allClear() {
  show.value = "";
}

function delBtn() {
  show.value = show.value.slice(0, -1);
}

function calcBtn() {
  try {
    show.value = eval(show.value);
  } catch {
    show.value = "Error";
  }
}

function getValue() {
  try {
    return eval(show.value);
  } catch {
    return NaN;
  }
}

function calcAnswer(func) {
  let value = getValue();
  if (isNaN(value)) return;

  switch (func) {
    case "sin":
      show.value = Math.sin(value * Math.PI / 180);
      break;

    case "cos":
      show.value = Math.cos(value * Math.PI / 180);
      break;

    case "tan":
      show.value = Math.tan(value * Math.PI / 180);
      break;

    case "log":
      show.value = Math.log10(value);
      break;

    case "sqrt":
      show.value = Math.sqrt(value);
      break;

    case "sq":
      show.value = value * value;
      break;
  }
}