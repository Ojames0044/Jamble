document.getElementsByClassName("compose").addEventListener("submit", function(event) {
  event.preventDefault();
  let confirmSubmit = confirm("Are you sure you want to post?");
  if (confirmSubmit) {
    alert("Done");
  }
}
)

//Funtion to confirm password
function validatePassword() {
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  if (password !== confirmPassword) {
    alert("Password do not match");
    return false; //stops form submission 
  }
  alert("Account created successfully");

  //Redirect to the dashboard

  window.location.href = "social platform.html";
  return false; // Allows form submission
}
 

// Function to toggle the dropdown menu

function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");


  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      for (var i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  }
}


//for forgotten password color changes

document.querySelector("p a").computedStyleMap.color = "red";

