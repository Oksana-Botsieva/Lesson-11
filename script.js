const input = document.getElementById('text');
const btn = document.getElementById('btn');

btn.addEventListener('click', function () {
  document.getElementById('square').style.backgroundColor = input.value 
})


document.getElementById('square').addEventListener('click', function(){
document.getElementById('e_btn').style.display = 'none'
})

document.getElementById('range').addEventListener('input', function () {
  let circle = document.getElementById('circle');
  circle.style.height = `${this.value}%`;
  circle.style.width = `${this.value}%`;
});

