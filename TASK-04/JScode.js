function addstudent() {
    var projectInput = document.getElementById("name").value;

    if (projectInput === "") {
      alert("ENTER THE STUDENT NAME");
      return;
    }

    var projectList = document.getElementById("newlist");

    var li = document.createElement("li");
    li.textContent = projectInput;
    projectList.appendChild(li);

    document.getElementById("name").value = "";
  }