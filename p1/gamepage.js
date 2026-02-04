let para = document.querySelector(".api-para");
let api_data;
let completion = 0;
async function getdata(num) {
  let url = `https://fakerapi.it/api/v1/texts?_quantity=1&_characters=${num}`;
  try {
    let res = await axios.get(url);
    return res.data;
  } catch (e) {
    console.log("Error occured: ", e);
  }
}
let i;
let j;
let temp = "";
let counter = 0;
let accu_words = 0;
let total_words = 0,
  actual_words = 0;
let min = 0;
let second = 10;
let count = 0;
let input = document.querySelector(".user-input");
let ori_min;
let ori_sec;
function underline_handling(event) {
  let flag = 1;
  if (event.data != null) {
    temp = temp + event.data;
  }
  console.log(temp);
  if (counter >= api_data.length) {
    input.value = "";
    input.removeEventListener("input", underline_handling);
    completion = 1;
    calculate_accuracy();
    return;
  }
  if (event.data === null) {
    temp = temp.substring(0, temp.length - 1);
    console.log("value of temp is ", temp);
    counter -= 1;
    console.log(counter);
    console.log(api_data.substring(0, counter));
    if (counter < 0) {
      counter = 0;
    }
    if (api_data.substring(0, counter) == temp) {
      input.classList.remove("red-bg");
      let letter =
        '<span style="color:white;">' +
        api_data.substring(0, counter) +
        '<span style="text-decoration:underline;">' +
        api_data[counter] +
        "</span>" +
        "</span>" +
        api_data.substring(counter + 1);
      para.innerHTML = letter;
    } else {
      let letter =
        '<span style="color:red;">' +
        api_data.substring(0, counter) +
        '<span style="text-decoration:underline;">' +
        api_data[counter] +
        "</span>" +
        "</span>" +
        api_data.substring(counter + 1);
      para.innerHTML = letter;
      input.classList.add("red-bg");
    }
    console.log("back space is presses");
    return;
  }
  total_words++;
  // event.data == api_data[counter]
  if (api_data.substring(0, counter + 1) == temp) {
    accu_words++;
    input.classList.remove("red-bg");
    let letter =
      '<span style="color:white;">' +
      api_data.substring(0, counter) +
      '<span style="text-decoration:underline;">' +
      api_data[counter] +
      "</span>" +
      "</span>" +
      api_data.substring(counter + 1);
    para.innerHTML = letter;
  } else {
    flag = 0;
    let letter =
      '<span style="color:red;">' +
      api_data.substring(0, counter) +
      '<span style="text-decoration:underline;">' +
      api_data[counter] +
      "</span>" +
      "</span>" +
      api_data.substring(counter + 1);
    para.innerHTML = letter;
    input.classList.add("red-bg");
  }
  if (api_data[counter] == " " && flag == 1) {
    input.value = "";
  }
  if (api_data[counter] == " ") {
    actual_words++;
  }
  prev = event.data;
  console.log(counter);
  counter++;
}
function calculate_accuracy() {
  let table = document.querySelector(".analysis");
  table.classList.add("display");
  let ans = accu_words / total_words;
  console.log("accurate words - ", accu_words);
  console.log("total words - ", total_words);
  ans = ans * 100;
  ans = ans.toFixed(2);
  let acc_title = document.querySelector(".accuracy1");
  let acc_value = document.querySelector(".accuracy2");
  if (ans >= 90) {
    acc_title.classList.add("green-col");
    acc_value.classList.add("green-col");
  } else if (ans < 90 && ans >= 75) {
    acc_title.classList.add("yellow-col");
    acc_value.classList.add("yellow-col");
  } else {
    acc_title.classList.add("red-col");
    acc_value.classList.add("red-col");
  }
  acc_value.innerText = `${ans}%`;
  clearInterval(j);
  let time2 = document.querySelector(".time2");
  time2.innerText = `${Math.floor((ori_min - min) / 10)}${
    (ori_min - min) % 10
  }:${Math.floor(ori_sec - second / 10)}${ori_sec - (second % 10)}`;
  let minutes = ori_min - min + (ori_sec - second) / 60;
  let wpm = Math.floor(actual_words / minutes);
  let wpm_ele = document.querySelector(".wpm");
  wpm_ele.innerText = wpm;
  let race = document.querySelector(".Race_again");
  race.innerText = "Race again";
  second = 10;
  min = 0;
  counter = 0;
  count = 0;
  input.disabled = true;
  input.addEventListener("input", underline_handling);
  temp = "";
  // para.innerText=api_data;
}

function set_timer() {
  document.querySelector(".analysis").classList.remove("display");
  let ele = document.querySelector(".timer-clock");
  let str = `${Math.floor(second / 10)}${second % 10}`;
  ele.innerText = `${Math.floor(min / 10)}${min % 10}:${str}`;
  second--;
  let ele1 = document.querySelector(".timer-title");
  ele1.innerText = "Get ready to race!";
  if (second <= 4 && min == 0 && count == 0) {
    ele1.innerHTML = `<span style="color:red">Get Ready!</span>`;
  } else if (min != 0 || second > 10 || count == 1) {
    ele1.innerHTML = `<span style="color:#F72798">Type the text below:</span>`;
  }
  if (second === -1 && min == 0) {
    clearInterval(i);
    count++;
    ele1.innerText = "";
    input.disabled = false;
    min = Math.floor(Math.random() * 2) + 1;
    second = 59;
    ori_min = min;
    ori_sec = second;
    if (count <= 1) {
      j = setInterval(set_timer, 1000);
    }
    if (count == 2) {
      ele.innerText = "";
      let race = document.querySelector(".Race_again");
      race.innerText = "Race again";
      ele1.innerText = "The race has ended.";
      min = 0;
      second = 0;
      count = 0;
      input.disabled = true;
      input.value = "";
      counter = 0;
      temp = "";
      para.classList.add("gray_color");
      clearInterval(j);
      min = 0;
      second = 10;
      alert("You are out of time");
    }
    return;
  }
  if (second === -1) {
    second = 59;
    min--;
  }
}
let menu = document.querySelector(".Menu");
menu.addEventListener("click", function () {
  window.location.href = "file:///D:/Desktop/Project/p1/typeracer.html";
});

let race = document.querySelector(".Race_again");
race.addEventListener("click", function () {
  getdata(100)
    .then((data) => {
      api_data = data.data[0].content;
      para.innerText = data.data[0].content;
      i = setInterval(set_timer, 1000);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
});

input.addEventListener("input", underline_handling);
