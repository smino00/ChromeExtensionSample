document.getElementById("run").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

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

    console.log("Sending message to content script:");
    chrome.tabs.sendMessage(tab.id, { type: "addProjects", settings });
});
