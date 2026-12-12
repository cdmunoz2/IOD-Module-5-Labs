function calculate(operation) {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;

  axios
    .get(`/calculator/${operation}`, { params: { num1, num2 } })
    .then((response) => {
      document.getElementById("result").innerHTML = response.data.result;
    });
}

const operations = ["add", "subtract", "multiply", "divide"];

operations.forEach((operation) => {
  document
    .getElementById(`${operation}Btn`)
    .addEventListener("click", () => calculate(operation));
});
