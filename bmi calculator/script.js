document.getElementById('calculateBtn').addEventListener('click', function () {
  const weight = document.getElementById('weight').value;
  const height = document.getElementById('height').value;
  const result = document.getElementById('result');

  if (weight === "" || height === "" || weight <= 0 || height <= 0) {
    result.innerHTML = "⚠️ Please enter valid values!";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

  let category = "";
  if (bmi < 18.5) {
    category = "Underweight 😕";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal weight 😊";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Overweight 😐";
  } else {
    category = "Obese 😟";
  }

  result.innerHTML = `Your BMI is <b>${bmi}</b><br>Category: <b>${category}</b>`;
});
