document.getElementById("set_timer").onclick = set_time;

let timer = null;

function set_time()
{
    if(timer != null)
    {
        clearInterval(timer);
    }

    document.getElementById("time").style.display = "flex";

    if(document.getElementById("time").value != "")
    {
        document.getElementById("set_timer").style.display = "none";
        document.getElementById("reset_timer").style.display = "block";
        let time = document.getElementById("time").value;
        let hours = Math.floor(time / 60);
        let minutes = time % 60;
        let seconds = 0;
        document.getElementById("timer").innerHTML = hours + ":" + minutes + ":00";

        document.getElementById("time").style.display = "none";

        timer = setInterval(countdown, 1000);

        function countdown()
        {
            let display_hours = hours < 10 ? "0" + hours : hours;
            let display_minutes = minutes < 10 ? "0" + minutes : minutes;
            let display_seconds = seconds < 10 ? "0" + seconds : seconds;
            
            
            document.getElementById("timer").innerHTML = display_hours + ":" + display_minutes + ":" + display_seconds;

            if(minutes == 0 && hours > 0 && seconds == 0)
            {
                hours--;
                minutes = 59;
                seconds = 59;
            }
            else if(minutes > 0 && seconds == 0)
            {
                minutes--;
                seconds = 59;
            }
            else if(minutes == 0 && hours == 0 && seconds == 0)
            {
                clearInterval(timer);
                document.getElementById("timer").innerHTML = "Time's up!";
            }
            seconds--;
        }                
        
    }
}
document.getElementById("reset_timer").onclick = reset_timer;

function reset_timer()
{
    clearInterval(timer);
    document.getElementById("time").value = "";
    document.getElementById("timer").innerHTML = "00:00:00";
    document.getElementById("reset_timer").style.display = "none";
    document.getElementById("set_timer").style.display = "block";
}

