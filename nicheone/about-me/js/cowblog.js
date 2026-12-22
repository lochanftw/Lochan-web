const cowNames = [
  "Horns", "Coby", "Daisy", "Ellie", "Charlotte", "Bully", "Duke", "Dahlia", "Maggie", "Emma",
  "Gertie", "Connie", "Charlie", "Honey", "Beaux", "Muffin", "Madeline", "Dora", "Lily", "Oliver",
  "Zack", "Stella", "Trudy", "Max", "Matilda", "Louis", "Ida", "Blanca", "Otis", "Holby",
  "Minnie", "Tank", "Princess", "Barney", "Diesel", "Elmo", "Elvis", "Fuzzy", "Hershey", "Dairy",
  "Katie", "Kyle", "Patty", "Angus", "Queenie", "Roy", "Scooby", "Violet", "Waldo", "Wilma"
];

function generateCowName() {
  const name = cowNames[Math.floor(Math.random() * cowNames.length)];
  document.getElementById("cow-name").textContent = `Your cow's name is: ${name}`;
  drawCowBlob(name);
}

function drawCowBlob(name) {
  const canvas = document.getElementById('cow-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fbeec1";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(15, 30);
  ctx.quadraticCurveTo(15, 15, 45, 15);
  ctx.quadraticCurveTo(210, 15, 210, 45);
  ctx.quadraticCurveTo(210, 97.5, 150, 97.5);
  ctx.quadraticCurveTo(45, 97.5, 15, 75);
  ctx.quadraticCurveTo(3.75, 67.5, 15, 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#000";
  ctx.font = "12px monospace";
  ctx.textAlign = "center";
  ctx.fillText("MY COW'S NAME IS", canvas.width / 2, 52.5);

  ctx.font = "bold 15px monospace";
  ctx.fillText(name.toUpperCase(), canvas.width / 2, 75);

  const img = new Image();
  img.onload = () => {
    ctx.drawImage(img, 0, 0, 60, 60);
  };
  img.src = 'data:image/gif;base64,R0lGODlhcQB4AKIAAKBAQCAgQP//////QP///wAAAAAAAAAAACH5BAUAAAQALAAAAABxAHgAAAP/SLrc/jDKSau9OGsSethgKI6M15FoqjrdMJxrLG/tC894HtW37vu83m8Yq9mIyGLAdUw6Scbmc6rxMIXU7MTqwmq/rKgXTPHouN0PGWOqtjkmNTq9Zr8r8bx+yaTXLS1meAEAhYUehodzfn9bfFIPeYmKkwCLgo0SRmNwcZWWhJNzmJ16dWJqJYigq4kdops9e6ZaqGGfrYahroGYJp+6pE+PNje5osCVeQvHyZxDxMV6zsm8Qs3Azz+os9XerA25v7BfUX3nr9/Oqcy748rsU+bnV+nquOHp7+Tl8/TY9yypcmcPHhl//3YFVLSH4bo1i+jZWMiwISuF1iBGRIfx/5skeAUzntqYpqO3j9ZMKso0yxPFiqFcZos3suVLWCpB0mxkERdAWClnZdKUEybFO3H+JI1U9GJTkEPzLbtVbd89bRppqToZUh3WbXek4szH9aiwYXsUyBzbqexVrWiD9fT54efLAAIEwE3SFeU6qwH36I0zWN5Tr4ARtyT8VcZhkDjv4s2bN0/lDpfjyp3p96YHyqBNXMas17A1nZ0XWgY9WE9mJyEXz1W9OrTryoYxdoP5GCdh1rdL5/bcVfHoyZSD7yRi969k5KJtRxdOJbHcX8W5Tv6dnPtyvlZlPw9+HDn1fi0HEp9lmzVupUupmmUf2n1j+L19164M/H7Nm/9OTZdcd2dFtRWA9BE4jn8H5YcaadJ1xGAt2QX2mX3ZFThUcx6Z119VEw4HoFwYNhWWI3s5ViFts/1VxmJnrMjiWh3G105sJ64g44gjigfidyPsyGOPLdI1g5BD8kijiyom6eRJZh3p4JNHRanilFQmeUyIL2KZJYJrcYnil2TSJZOYjpSpJm+toEmUl0oWqd+ZQIrA4ZdLDunmmGv6Vuaeb8LJ4poapnCnnoeCWWeQia7XJzgxIumoW4oC0agl8GT6l3U1giUppkCF+qCgherIKTKiBmPmqZ0yx2pfEsY6DZGLKmEdrLHO+amRsMmGq6bXsdohhTZFpoyupAKKwm6z1ykmLC+8GLjlnaltGm1U00qa6LQGqqXbs8+xJa2sgq4j7riokfltrWDgeimlOWKLI7hvTdXtjbo+ae+9ZAW1K2fsyjuqlspmkW2eFgY8Lrn0nssvUaP+W+rD6iHbW7wUM8VwtSllbMfGswbrcQbN+CrUyCS7OxfGKL+56pIF34tNkTF3e+utLYfQcDA56/yuwj2H8WnNGYNLtMevHo0yzBMH7QaMTl9pY9RUV2311VgTkQAAOw==';
}