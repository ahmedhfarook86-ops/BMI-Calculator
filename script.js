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

   if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi >= 18.5 && bmi < 25) {
    category = "Normal";
  } else {
    category = "Obesity";
  }

  document.getElementById("result").innerText = `Your BMI is: ${bmi.toFixed(
    2
  )} (${category})`;
}


