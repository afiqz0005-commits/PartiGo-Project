<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — Admin Console";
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
      <a href="index.php" class="logo">
        <img src="images/logo.png" alt="PartiGo Logo" class="logo-img" />
      </a>

      <nav class="nav-menu">
        <a href="index.php" data-i18n="nav_home">Home</a>
        <a href="jobs.php" data-i18n="nav_jobs">Find Jobs</a>
        <a href="applications.php" data-i18n="nav_apps">My Applications</a>
        <a href="post-job.php" data-i18n="nav_post">Post a Task</a>
        <a href="profile.php" data-i18n="nav_profile">Profile</a>
        <a href="admin.php" class="active" data-i18n="nav_admin">Admin</a>
      </nav>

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
      <div class="page-kicker">PLATFORM MODERATION</div>
      <h1>Admin Moderation &amp; Monitor</h1>
      <p>Review newly posted jobs, approve or reject listings with notes, and monitor platform activity.</p>
    </div>
  </section>

  <!-- Admin console main area -->
  <main class="container section">
    <!-- Access denied fallback for non-admin sessions -->
    <div id="admin-denied-box" class="board-card admin-center-card" style="display: none;">
      <h3>Admin Access Only</h3>
      <p class="job-desc">Please log in with an Admin account to review pending job listings and moderate posts.</p>
      <div><a href="login.php" class="btn btn-primary">Log In as Admin</a></div>
    </div>

    <!-- Admin moderation panel -->
    <div id="admin-panel-wrap" style="display: none;">
      <!-- Summary counters -->
      <div class="admin-stats-grid">
        <div class="admin-stat-card">
          <div class="admin-stat-num" id="adm-pending-count">0</div>
          <div class="admin-stat-label">Pending Approval</div>
        </div>
        <div class="admin-stat-card">
          <div class="admin-stat-num" id="adm-approved-count">0</div>
          <div class="admin-stat-label">Approved Live</div>
        </div>
        <div class="admin-stat-card">
          <div class="admin-stat-num" id="adm-rejected-count">0</div>
          <div class="admin-stat-label">Rejected Posts</div>
        </div>
        <div class="admin-stat-card">
          <div class="admin-stat-num" id="adm-users-count">0</div>
          <div class="admin-stat-label">Registered Users</div>
        </div>
      </div>

      <!-- Pending approval queue -->
      <section class="admin-section-block">
        <div class="section-header">
          <div>
            <h2>Pending Job Approval Queue</h2>
            <p>Jobs submitted by students or employers appear here first before becoming live on Find Jobs.</p>
          </div>
        </div>
        <div id="admin-pending-list" class="admin-pending-stack"></div>
      </section>

      <!-- All jobs monitor -->
      <section class="admin-section-block">
        <div class="section-header">
          <div>
            <h2>All Job Listings Monitor</h2>
            <p>Click Details to open full listing info, reject with a note, or delete inappropriate listings.</p>
          </div>
        </div>
        <div id="admin-all-jobs-list"></div>
      </section>

      <!-- Registered accounts list -->
      <section>
        <div class="section-header">
          <div>
            <h2>Registered Accounts</h2>
            <p>Overview of student, employer, and admin accounts registered in this browser session.</p>
          </div>
        </div>
        <div id="admin-users-list" class="jobs-grid"></div>
      </section>
    </div>
  </main>

  <!-- Job details & moderation modal -->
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

  <!-- Shared footer -->
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>PartiGo</strong> &mdash; Student part-time jobs &amp; campus micro-tasks in Durian Tunggal.
      </div>
      <div class="footer-links">
        <a href="index.php">Home</a>
        <a href="jobs.php">Find Jobs</a>
        <a href="admin.php">Admin</a>
      </div>
    </div>
  </footer>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>