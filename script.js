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
  } else if (bmi >= 25 && bmi < 30) {
    category = "Overweight ";
  } else if (bmi <= 30 && bmi < 35) {
    category = "Obesity (class 1)";
  } else if (bmi >= 35 && bmi < 40) {
    category = "Obesity (class 2)";
  } else {
    category = "Obesity (class 3/ Morbid Obesity)";
  }

  document.getElementById("result").innerText = `Your BMI is: ${bmi.toFixed(
    2
  )} (${category})`;
}



