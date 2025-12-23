function CalculateBMI() {
  let weightInput = document.getElementById("weight");
  let heightInput = document.getElementById("height");

  let weight = Number(weightInput.value);
  let heightCm = Number(heightInput.value);

  if (!weight || !heightCm) {
    document.getElementById("result").innerText =
      "Please enter valid weight and height.";
    return;
  }

  let heightMeters = heightCm / 100;

  let bmi = weight / (heightMeters * heightMeters);

  document.getElementById("result").innerText = `Your BMI is: ${bmi.toFixed(
    2
  )}`;
}
