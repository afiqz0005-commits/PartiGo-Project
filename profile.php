<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — My Profile";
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
        <a href="profile.php" class="active" data-i18n="nav_profile">Profile</a>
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
      <div class="page-kicker">ACCOUNT &amp; ACTIVITY</div>
      <h1>My Profile &amp; Summary</h1>
      <p>Manage your personal details, profile picture, completed work proofs, and Stripe payment records.</p>
    </div>
  </section>

  <!-- Main profile container -->
  <main class="container section" id="profile-main-container">
    <!-- Guest prompt shown when not logged in -->
    <div class="board-card" id="profile-guest-box" style="display: none; text-align: center; padding: 44px;">
      <h3>Please Log In First</h3>
      <p class="job-desc">You need to log in to view and edit your profile or check your activity summary.</p>
      <div><a href="login.php" class="btn btn-primary">Log In Now</a></div>
    </div>

    <!-- Authenticated profile layout -->
    <div id="profile-content-wrap" style="display: none;">
      <div style="display: grid; grid-template-columns: 320px 1fr; gap: 24px; align-items: start;" class="profile-grid-layout">
        <!-- Sidebar: avatar preview and photo controls -->
        <aside class="filter-card" style="text-align: center;">
          <div id="profile-avatar-preview" style="width: 112px; height: 112px; border-radius: 50%; margin: 0 auto 14px; display: grid; place-items: center; font-size: 2.6rem; font-weight: 800; color: #ffffff; overflow: hidden; border: 3px solid #bfdbfe; box-shadow: 0 8px 20px rgba(10, 31, 68, 0.12);">
            A
          </div>

          <h2 id="profile-display-name" style="font-size: 1.25rem; color: var(--navy); margin-bottom: 4px;">User Name</h2>
          <div id="profile-display-email" style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 10px;">user@example.com</div>
          <span id="profile-role-badge" class="badge-peer">Student Account</span>

          <div style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px;">
            <label for="profile-photo-input" class="btn btn-primary" style="width: 100%; cursor: pointer;">Change Profile Photo</label>
            <input type="file" id="profile-photo-input" accept="image/*" style="display: none;" />
            <button type="button" id="profile-remove-photo-btn" class="btn btn-outline" style="width: 100%; display: none;">Use Initial Avatar</button>
          </div>
          <p class="form-hint" style="margin-top: 8px;">Supports JPG, PNG, or WebP. Automatically resized for browser storage.</p>
        </aside>

        <!-- Right column: personal info form and activity summary -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <!-- Editable personal information -->
          <section class="board-card" style="border-left: 4px solid var(--primary);">
            <div style="margin-bottom: 16px;">
              <h3 style="font-size: 1.2rem; color: var(--navy);">Personal Information</h3>
              <p style="font-size: 0.86rem; color: var(--text-muted);">Update your name, contact number, campus location, and skills.</p>
            </div>

            <form id="profile-edit-form">
              <div class="form-grid-2">
                <div class="form-group">
                  <label for="prof-name">Full Name / Business Name</label>
                  <input type="text" id="prof-name" class="form-control" required />
                </div>

                <div class="form-group">
                  <label for="prof-phone">Phone Number</label>
                  <input type="tel" id="prof-phone" class="form-control" placeholder="+60 12 345 6789" required />
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label for="prof-location">Default Location</label>
                  <select id="prof-location" class="form-control">
                    <option value="UTeM Main Campus">UTeM Main Campus</option>
                    <option value="Kolej Kediaman Satria">Kolej Kediaman Satria</option>
                    <option value="Durian Tunggal Town">Durian Tunggal Town</option>
                  </select>
                </div>

                <div class="form-group" id="prof-skills-group">
                  <label for="prof-skills">Skills (Comma separated)</label>
                  <input type="text" id="prof-skills" class="form-control" placeholder="e.g., Rider, Cashier, Event Crew" />
                </div>
              </div>

              <div class="form-group">
                <label for="prof-bio">Short Bio / Description</label>
                <textarea id="prof-bio" class="form-control" rows="3" placeholder="Tell employers or students a little about yourself..."></textarea>
              </div>

              <div style="display: flex; justify-content: flex-end;">
                <button type="submit" class="btn btn-primary">Save Profile Changes</button>
              </div>
            </form>
          </section>

          <!-- Activity counters and lists (completed history appended by app.js) -->
          <section class="board-card" style="border-left: 4px solid var(--navy);">
            <div style="margin-bottom: 16px;">
              <h3 style="font-size: 1.2rem; color: var(--navy);">Activity Summary on PartiGo</h3>
              <p style="font-size: 0.86rem; color: var(--text-muted);">Overview of gigs created, applications, completed tasks, and Stripe payouts.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 22px;" class="profile-stats-grid">
              <div style="background: var(--blue-tint); border: 1px solid #bfdbfe; border-radius: 10px; padding: 14px; text-align: center;">
                <div id="sum-created-count" style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">0</div>
                <div style="font-size: 0.78rem; font-weight: 600; color: var(--navy);">Gigs Created</div>
              </div>
              <div id="sum-applied-box" style="background: var(--blue-tint); border: 1px solid #bfdbfe; border-radius: 10px; padding: 14px; text-align: center;">
                <div id="sum-applied-count" style="font-size: 1.5rem; font-weight: 800; color: var(--navy);">0</div>
                <div style="font-size: 0.78rem; font-weight: 600; color: var(--navy);">Jobs Applied</div>
              </div>
              <div id="sum-accepted-box" style="background: var(--green-bg); border: 1px solid #bbf7d0; border-radius: 10px; padding: 14px; text-align: center;">
                <div id="sum-accepted-count" style="font-size: 1.5rem; font-weight: 800; color: var(--green-text);">0</div>
                <div style="font-size: 0.78rem; font-weight: 600; color: var(--green-text);">Accepted</div>
              </div>
              <div style="background: var(--amber-bg); border: 1px solid #fde68a; border-radius: 10px; padding: 14px; text-align: center;">
                <div id="sum-incoming-count" style="font-size: 1.5rem; font-weight: 800; color: var(--amber-text);">0</div>
                <div style="font-size: 0.78rem; font-weight: 600; color: var(--amber-text);">Incoming Requests</div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 18px;" class="profile-lists-grid">
              <div>
                <h4 style="font-size: 0.95rem; color: var(--navy); margin-bottom: 10px;">Gigs You Created</h4>
                <div id="profile-created-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
              </div>

              <div id="profile-applied-column">
                <h4 style="font-size: 0.95rem; color: var(--navy); margin-bottom: 10px;">Jobs You Applied For</h4>
                <div id="profile-applied-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
              </div>
            </div>
          </section>
        </div>
      </div>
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
        <a href="post-job.php">Post a Task</a>
      </div>
    </div>
  </footer>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>