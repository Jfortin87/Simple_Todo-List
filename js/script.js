//mt Add Todo function with delete, complete, Create.
function addTask() {
  //st Get element by  ID
  let input = document.getElementById("taskInput");
  let li = document.createElement("li");

  //st Set value of Todo
  li.textContent = input.value;

  //st Mark Todo as completed on click
  li.onclick = function () {
    li.style.textDecoration = "line-through";
    li.style.color = "gray";
  };

  //st Unmark Completed Todo on wheel scroll
  li.onwheel = function (e) {
    li.style.textDecoration = "none";
    li.style.color = "rgb(77, 151, 3)";
  };

  //st Remove Todo on double click
  li.ondblclick = function () {
    li.remove();
  };

  //! Alternative styling for Todo items using javascript (uncomment to use).
  // li.style.border = "1px solid black";
  // li.style.borderRadius = "5px";
  // li.style.padding = "10px";
  // li.style.margin = "5px";
  // li.style.cursor = "pointer";

  //st Append the new Todo to the list using DOM manipulation (.appendChild).
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
