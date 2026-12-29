<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — Find Jobs & Micro-Tasks";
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
  <title><?= htmlspecialchars($pageTitle) ?></title>
  <link rel="stylesheet" href="css/style.css" />
</head>

<body>
  <!-- Shared top navigation bar -->
  <header class="navbar">
    <div class="container nav-inner">
      <!-- Brand logo linking back to the home page -->
      <a href="index.php" class="logo">
        <img src="images/logo.png" alt="PartiGo Logo" class="logo-img" />
      </a>

      <nav class="nav-menu">
        <a href="index.php" data-i18n="nav_home">Home</a>
        <a href="jobs.php" class="active" data-i18n="nav_jobs">Find Jobs</a>
        <a href="applications.php" data-i18n="nav_apps">My Applications</a>
        <a href="post-job.php" data-i18n="nav_post">Post a Task</a>
        <a href="profile.php" data-i18n="nav_profile">Profile</a>
      </nav>

      <div class="nav-actions" id="nav-auth-area">
        <!-- Toggle button to switch page language between Bahasa Melayu and English -->
        <button type="button" class="lang-btn" id="lang-toggle">BM | EN</button>
        <a href="login.php" class="btn btn-outline" data-i18n="btn_login">Log In</a>
        <a href="register.php" class="btn btn-primary" data-i18n="btn_register">Register</a>
      </div>
    </div>
  </header>

  <!-- Page banner -->
  <section class="page-banner">
    <div class="container">
      <div class="page-kicker">DURIAN TUNGGAL &bull; JOB SEARCH BOARD</div>
      <h1>Find your next campus gig</h1>
      <p>Browse flexible part-time jobs and micro-tasks around UTeM and Durian Tunggal.</p>
    </div>
  </section>

  <!-- Filter sidebar and listings board -->
  <main class="container jobs-layout">
    <aside class="filter-card">
      <div class="filter-header">
        <h2>Filters</h2>
        <button type="button" id="filter-reset-btn" class="filter-reset">Reset</button>
      </div>

      <form id="jobs-filter-form">
        <!-- Location filter -->
        <div class="filter-group">
          <label class="group-title" for="filter-location">Location</label>
          <select id="filter-location" class="form-control">
            <option value="all">All Durian Tunggal &amp; UTeM</option>
            <option value="UTeM Main Campus">UTeM Main Campus</option>
            <option value="Kolej Kediaman Satria">Kolej Kediaman Satria</option>
            <option value="Durian Tunggal Town">Durian Tunggal Town</option>
          </select>
        </div>

        <!-- Category checkboxes -->
        <div class="filter-group">
          <label class="group-title">Category</label>
          <div class="check-list" id="filter-categories">
            <label class="check-item"><input type="checkbox" value="Campus Errands" checked /><span>Campus
                Errands</span></label>
            <label class="check-item"><input type="checkbox" value="Food Delivery" checked /><span>Food
                Delivery</span></label>
            <label class="check-item"><input type="checkbox" value="F&B Part-Time" checked /><span>F&amp;B
                Part-Time</span></label>
            <label class="check-item"><input type="checkbox" value="Event Helper" checked /><span>Event
                Helper</span></label>
            <label class="check-item"><input type="checkbox" value="Retail Assistant" checked /><span>Retail
                Assistant</span></label>
          </div>
        </div>

        <!-- Pay rate filter -->
        <div class="filter-group">
          <label class="group-title" for="filter-rate">Pay Rate (RM)</label>
          <select id="filter-rate" class="form-control">
            <option value="all">Any Pay Rate</option>
            <option value="8-10">RM 8.00 &ndash; RM 10.00</option>
            <option value="10-15">RM 10.00 &ndash; RM 15.00</option>
            <option value="15-plus">RM 15.00+</option>
          </select>
        </div>

        <!-- Closing window filter -->
        <div class="filter-group">
          <label for="filter-days">Closing / Schedule Window</label>
          <select id="filter-days" class="form-control">
            <option value="all">All Active Days</option>
            <option value="today">Today Only</option>
            <option value="3">Next 3 Days</option>
            <option value="7">Next 7 Days</option>
            <option value="14">Next 14 Days</option>
          </select>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%;">Apply Filters</button>
      </form>
    </aside>

    <!-- Search, sort, and job cards grid -->
    <section>
      <div class="listings-top">
        <div class="listings-count">
          <strong id="jobs-count-label">Showing Active Gigs</strong>
          <span>Expired or slot-full listings are automatically removed from Find Jobs</span>
        </div>

        <div class="listings-controls">
          <input type="search" id="job-search-input" class="search-input" placeholder="Search jobs or tasks..." />
          <select id="job-sort-select" class="sort-select" aria-label="Sort by">
            <option value="latest">Sort by: Latest</option>
            <option value="rate-high">Pay Rate: High to Low</option>
            <option value="rate-low">Pay Rate: Low to High</option>
          </select>
        </div>
      </div>

      <div class="board-grid" id="jobs-board-grid"></div>
    </section>
  </main>

  <!-- Shared footer -->
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>PartiGo</strong> &mdash; Student part-time jobs &amp; campus micro-tasks in Durian Tunggal.
      </div>
      <div class="footer-links">
        <a href="index.php">Home</a>
        <a href="applications.php">My Applications</a>
        <a href="post-job.php">Post a Task</a>
      </div>
    </div>
  </footer>

  <!-- Job details modal -->
  <div class="modal-backdrop" id="job-modal">
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <div>
          <h2 id="modal-title">Job Title</h2>
          <div class="job-org" id="modal-org">Organization</div>
        </div>
        <button type="button" class="modal-close" id="modal-close" aria-label="Close modal">&times;</button>
      </div>
      <div id="modal-badge-wrap"></div>
      <div class="rate-box" id="modal-rate">RM 0.00 /hr</div>
      <p class="job-desc" id="modal-desc"></p>
      <div class="modal-meta" id="modal-meta"></div>
      <div id="admin-modal-moderation" class="modal-moderation"></div>
      <div class="modal-footer">
        <button type="button" class="btn btn-outline" id="modal-cancel">Close</button>
        <button type="button" class="btn btn-primary" id="modal-apply-btn">Apply Now</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>

</html>