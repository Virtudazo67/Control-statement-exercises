let stud = prompt("Are you a student? (yes/no)").toLowerCase();
let old = prompt("Are you a senior citizen? (yes/no)").toLowerCase();
if (stud === "yes" || old === "yes") {
    document.body.innerHTML = "You get a discounted fare.";
} else {
    document.body.innerHTML = "You will pay the regular fare.";
}

