const settings = [
{
    Color : "",
    Title:"Backlog"
},
{
    Color : "#009800",
    Title:"To Do"
},
{
    Color : "#207de5",
    Title:"In Progress"
},
{
    Color : "#e11d21",
    Title:"Close"
}
]

for (let i = 0; i < settings.length; i++) {
    const title = settings[i].Title;
    const color = settings[i].Color;
    const showModel = document.querySelector("#show-modal");
    showModel?.click();

    const interval = setInterval(() => {
    const input = document.querySelector("#new_project_column");
    if (input) {
        input.value = title;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        clearInterval(interval);
    }
    const inpuColor = document.querySelector("#new_project_column_color_picker");
    if (inpuColor) {
        inpuColor.value = color;
        inpuColor.dispatchEvent(new Event("input", { bubbles: true }));
    }

    const newProject = document.querySelector("#new_project_column_submit");
    newProject?.click();
}, 500);

}


