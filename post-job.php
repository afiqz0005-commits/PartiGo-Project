<?php
// Page title and anti-cache headers so browser does not serve stale pages
$pageTitle = "PartiGo — Post a Job or Micro-Task";
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Cache-Control: post-check=0, pre-check=0", false);
header("Pragma: no-cache");
header("Expires: Sat, 26 Jul 1997 05:00:00 GMT");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- Escaped dynamic page title -->
  <title><?= htmlspecialchars($pageTitle) ?></title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <!-- Shared top navigation bar -->
  <header class="navbar">
    <div class="container nav-inner">
      <a href="index.php" class="logo">
        <img src="images/logo.png" alt="PartiGo Logo" class="logo-img" />
      </a>

      <!-- Main page links with i18n keys -->
      <nav class="nav-menu">
        <a href="index.php" data-i18n="nav_home">Home</a>
        <a href="jobs.php" data-i18n="nav_jobs">Find Jobs</a>
        <a href="applications.php" data-i18n="nav_apps">My Applications</a>
        <a href="post-job.php" class="active" data-i18n="nav_post">Post a Task</a>
        <a href="profile.php" data-i18n="nav_profile">Profile</a>
      </nav>

      <!-- Language switcher and auth buttons (populated by app.js) -->
      <div class="nav-actions" id="nav-auth-area">
        <button type="button" class="lang-btn" id="lang-toggle">BM | EN</button>
        <a href="login.php" class="btn btn-outline" data-i18n="btn_login">Log In</a>
        <a href="register.php" class="btn btn-primary" data-i18n="btn_register">Register</a>
      </div>
    </div>
  </header>

  <!-- Page banner -->
  <section class="page-banner">
    <div class="container">
      <div class="page-kicker">EMPLOYER &amp; PEER POSTING</div>
      <h1>Post a Job or Campus Micro-Task</h1>
      <p>Reach verified UTeM students in Durian Tunggal within minutes.</p>
    </div>
  </section>

  <!-- Job posting form card -->
  <main class="container">
    <div class="form-page-card">
      <form id="post-job-form">
        <!-- Job title input -->
        <div class="form-group">
          <label for="job-title">Job / Task Title</label>
          <input type="text" id="job-title" class="form-control" placeholder="e.g., Barista Helper / Parcel Pickup" required />
        </div>

        <!-- Organization name and poster type -->
        <div class="form-grid-2">
          <div class="form-group">
            <label for="job-org">Company / Your Name</label>
            <input type="text" id="job-org" class="form-control" placeholder="e.g., Kopi Kampus DT" required />
          </div>

          <div class="form-group">
            <label for="job-poster-type">Poster Type</label>
            <select id="job-poster-type" class="form-control">
              <option value="Verified Employer">Verified Employer</option>
              <option value="Peer Student">Peer Student</option>
            </select>
          </div>
        </div>

        <!-- Category and campus/town location -->
        <div class="form-grid-2">
          <div class="form-group">
            <label for="job-category">Category</label>
            <select id="job-category" class="form-control">
              <option value="Campus Errands">Campus Errands</option>
              <option value="Food Delivery">Food Delivery</option>
              <option value="F&B Part-Time">F&amp;B Part-Time</option>
              <option value="Event Helper">Event Helper</option>
              <option value="Retail Assistant">Retail Assistant</option>
            </select>
          </div>

          <div class="form-group">
            <label for="job-location">Location</label>
            <select id="job-location" class="form-control">
              <option value="UTeM Main Campus">UTeM Main Campus</option>
              <option value="Kolej Kediaman Satria">Kolej Kediaman Satria</option>
              <option value="Durian Tunggal Town">Durian Tunggal Town</option>
            </select>
          </div>
        </div>

        <!-- Pay rate and unit -->
        <div class="form-grid-2">
          <div class="form-group">
            <label for="job-rate">Pay Rate (RM)</label>
            <input type="number" id="job-rate" class="form-control" min="5" step="0.5" placeholder="10.00" required />
          </div>

          <div class="form-group">
            <label for="job-rate-unit">Rate Type</label>
            <select id="job-rate-unit" class="form-control">
              <option value="/hr">Per Hour (/hr)</option>
              <option value="/task">Per Task (/task)</option>
              <option value="/day">Per Day (/day)</option>
            </select>
          </div>
        </div>

        <!-- Slots needed and closing date -->
        <div class="form-grid-2">
          <div class="form-group">
            <label for="job-slots">Number of People Needed (Slots)</label>
            <input type="number" id="job-slots" class="form-control" min="1" max="50" value="1" required />
            <div class="form-hint">Once slots are full, new applicants are auto-rejected and listing is removed from Find Jobs.</div>
          </div>

          <div class="form-group">
            <label for="job-closing">Closing Date</label>
            <input type="date" id="job-closing" class="form-control" required />
            <div class="form-hint">Must be today or a future date.</div>
          </div>
        </div>

        <!-- Optional operating / shift time -->
        <div class="form-group">
          <label>Operating / Shift Time <span style="font-weight: 400; color: var(--text-muted);">(Optional — leave blank if flexible)</span></label>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label for="job-time-start" style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 4px; display: block;">Start Time</label>
              <input type="time" id="job-time-start" class="form-control" />
            </div>
            <div>
              <label for="job-time-end" style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 4px; display: block;">End Time</label>
              <input type="time" id="job-time-end" class="form-control" />
            </div>
          </div>
        </div>

        <!-- Job description -->
        <div class="form-group">
          <label for="job-desc">Job Description &amp; Requirements</label>
          <textarea id="job-desc" class="form-control" rows="4" placeholder="Describe the shift timing, duties, and any simple requirements..." required></textarea>
        </div>

        <!-- Form actions -->
        <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
          <a href="jobs.php" class="btn btn-outline">Cancel</a>
          <button type="submit" class="btn btn-primary">+ Publish Job Listing</button>
        </div>
      </form>
    </div>
  </main>

  <!-- Shared footer -->
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>PartiGo</strong> &mdash; Student part-time jobs &amp; campus micro-tasks in Durian Tunggal.
      </div>
      <div class="footer-links">
        <a href="index.php">Home</a>
        <a href="jobs.php">Find Jobs</a>
        <a href="applications.php">My Applications</a>
      </div>
    </div>
  </footer>

  <!-- Toast notification and main JS -->
  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>