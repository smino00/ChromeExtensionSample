chrome.runtime.onMessage.addListener((msg) => {
    console.log("Message received in content script:");
  if (msg.type === "addProjects") {
    const settings = msg.settings;
      settings.forEach(({ Title, Color }) => {
    const title = settings[i].Title;
    const color = settings[i].Color;
    const showModel = tab.document.querySelector("#show-modal");
    showModel?.click();

    const interval = setInterval(() => {
    const input = tab.document.querySelector("#new_project_column");
    if (input) {
        input.value = title;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        clearInterval(interval);
    }
    const inpuColor = tab.document.querySelector("#new_project_column_color_picker");
    if (inpuColor) {
        inpuColor.value = color;
        inpuColor.dispatchEvent(new Event("input", { bubbles: true }));
    }

    const newProject = tab.document.querySelector("#new_project_column_submit");
    newProject?.click();
}, 500);
   });
  }
});
