
let schedule = [];

function save_task()
{
    
    let task = 
    {
        name: document.getElementById("task_input").value,
        color: document.getElementById("color_input").value,
        start: document.getElementById("start").value,
        stop: document.getElementById("stop").value
    };
    schedule.push(task);
}

let day_index = 0;

document.getElementById('tabela').addEventListener('click', (e) =>
{
    if(e.target.tagName === 'TH' && e.target.cellIndex !== 0)
    {
        day_index = e.target.cellIndex;
        document.getElementById("add_task_form").style.display = "block";
    }
});

document.getElementById("add_task").onclick = add_task;

function add_task()
{
    const name = document.getElementById("task_input").value;
    const color = document.getElementById("color_input").value;
    const start = document.getElementById("start").value;
    const stop = document.getElementById("stop").value;

    if(name == "" || start == "" || stop == "")
        {return alert("Fill the fields!");}

    const table = document.getElementById("tabela");
    const first_row = table.rows[0];
    const day = first_row.cells[day_index];

    const rect = day.getBoundingClientRect();
    const table_rect = table.getBoundingClientRect();

    const hour_height = table.rows[1].offsetHeight;
    const start_split = start.split(":");
    const start_time = parseFloat(start_split[0]) + (parseFloat(start_split[1]) / 60);
    const stop_split = stop.split(":");
    const stop_time = parseFloat(stop_split[0]) + (parseFloat(stop_split[1]) / 60);
    const duration = stop_time - start_time;

    const topOffset = (start_time - 7) * hour_height;
    const block_height = duration * hour_height;

    const block = document.createElement("div");
    block.innerText = name;
    block.style.backgroundColor = color;
    block.style.position = "absolute";
    block.style.top = (table.rows[1].offsetTop + topOffset) + "px";
    block.style.left = day.offsetLeft + "px";
    block.style.width = day.offsetWidth - 2 + "px";
    block.style.height = block_height + "px";
    block.style.display = "flex";
    block.style.color = "white";
    block.style.padding = "5px";
    block.style.boxSizing = "border-box";
    block.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.5)";

    document.getElementById("tabela").appendChild(block);

    document.getElementById("add_task_form").style.display = "none";
};

