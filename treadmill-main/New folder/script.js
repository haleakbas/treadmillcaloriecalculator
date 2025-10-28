window.onload = function(){
    if(!window.location.hash){
        window.location = window.location + '#loaded';
        window.location.reload();
    }

let count = 0;
let sCount = 0;
document.getElementById("incline-up-btn").onclick = function(){
    if (count < 15){
        count += 1;
    }
    
    document.getElementById("countlabel1").innerHTML = count;
}

document.getElementById("incline-down-btn").onclick = function(){
    if(count > 0){
        count -= 1;
    }
    document.getElementById("countlabel1").innerHTML = count;
}

document.getElementById("speed-up-btn").onclick = function(){
    if(sCount < 10){
        sCount += .5;
    }
    document.getElementById("countlabel2").innerHTML = sCount;
    

}

document.getElementById("speed-down-btn").onclick = function(){
    if(sCount > 0){
        sCount -= .5;
    }
    document.getElementById("countlabel2").innerHTML = sCount;
    
}

document.getElementById("calculate").onclick = function(){
    const totalCalories = calculate();
    document.getElementById("result").innerHTML;
}



function calculate(){
    console.log('test')
    let incl = document.getElementById("countlabel1").innerHTML; //innerHTML bc span
    incl = incl / 100; //turning the percentage to a decimal
    let speed = document.getElementById("countlabel2").innerHTML; //innerHTML bc span
    speed = speed * 26.8; //converting it to meters
    let weight = document.getElementById("weight").value;
    let time = document.getElementById("time").value;
    let distance = document.getElementById("distance").value;
    distance = (distance * 1.6 * 1000);


    //if speed < 3.7, walking: (0.1 x speed) + (1.8 x speed x incl) + 3.5
    //(walking * weight) / 200 = calorie per min * time

    //if speed > 3.7, running:  (0.2 x speed) + 0.9 x speed x incl) + 3.5
    //(running * weight) / 200 = calorie per min * time

    let caloriesPerMin;

    if (speed < 3.7){
        const walking = (0.1 * speed) + (1.8 * speed * incl) + 3.5;
        caloriesPerMin = (walking * weight) / 200;
    } else {
        running = (0.2 * speed) + (0.9 * speed * incl) + 3.5;
        caloriesPerMin = (running * weight) / 200;
    }
    
    const totalCalories = caloriesPerMin * time;
      return totalCalories;
    

}

}