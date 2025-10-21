async function apicall() {
  let result = await fetch("https://meowfacts.herokuapp.com/");
  let finalresult = await result.json();
  let ultimeresult = finalresult.data[0];
  // console.log(ultimeresult);
  document.getElementById("content").innerHTML = ultimeresult;
}
