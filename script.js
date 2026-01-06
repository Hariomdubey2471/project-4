function toggleModal(openBtnId, modalId, closeSelectors) {
  const modal = document.getElementById(modalId);
  const openBtn = document.getElementById(openBtnId);
  const closes = document.querySelectorAll(closeSelectors);

  if (!modal || !openBtn) return;

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
  closes.forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.add("hidden"));
  });
}

document.querySelectorAll(".applyBtn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = document.getElementById("applyModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
});
toggleModal("closeApply", "applyModal", "#closeApply", "#cancelApply");

toggleModal("openPostJob", "postJobModal", "#closePostJob", "#cancelPostJob");
//document.addEventListener("DOMContentLoaded", () => {
  const postJobBtn = document.getElementById("openPostJob");
  const recruiterLoginBtn = document.getElementById("loginRecruiterBtn");
  const jobSeekerBtn = document.getElementById("loginSeekerBtn");

  if (postJobBtn) {
    postJobBtn.addEventListener("click", () => {
      alert("Post Job buttom clicked");
    });
  }

  if (recruiterLoginBtn) {
    recruiterLoginBtn.addEventListener("click", () => {
      alert("Recruiter Login button clicked");
    });
  }

  if (jobSeekerBtn) {
    jobSeekerBtn.addEventListener("click", () => {
      alert("Job Seeker Login button clicked");
    });
  }
//});
document.addEventListener("DOMContentLoaded", () => {
        document.getElementById("postJobBtn").addEventListener("click", () => {
            window.location.href = "post-job.html";
        });
    });
 
    <script>
        // Get the button and the form elements by their IDs
        const loginBtn = document.getElementById('recruiterLoginBtn');
        const loginForm = document.getElementById('loginForm');

        // Add an event listener to the button
        loginBtn.addEventListener('click', function() {
            // Toggle the 'show' class on the form container
            // This will make it visible if hidden, and hidden if visible
            loginForm.classList.toggle('show')
        });
    </script>

