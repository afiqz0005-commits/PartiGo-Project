<?php
// Initialize home page metadata and prevent browser caching
$pageTitle = "PartiGo — Find Work, Earn More, Anytime in Durian Tunggal";
$activeNav = "home";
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

  <!-- Primary header and navigation links -->
  <header class="navbar">
    <div class="container nav-inner">
      <a href="index.php" class="logo">
        <img src="images/logo.png" alt="PartiGo Logo" class="logo-img" />
      </a>

      <nav class="nav-menu"> 
        <a href="index.php" class="<?= $activeNav === 'home' ? 'active' : '' ?>" data-i18n="nav_home">Home</a>
        <a href="jobs.php" data-i18n="nav_jobs">Find Jobs</a>
        <a href="applications.php" data-i18n="nav_apps">My Applications</a>
        <a href="post-job.php" data-i18n="nav_post">Post a Task</a>
        <a href="profile.php" data-i18n="nav_profile">Profile</a>
      </nav>

      <div class="nav-actions" id="nav-auth-area">
        <button type="button" class="lang-btn" id="lang-toggle">BM | EN</button>
        <a href="login.php" class="btn btn-outline" data-i18n="btn_login">Log In</a>
        <a href="register.php" class="btn btn-primary" data-i18n="btn_register">Register</a>
      </div>
    </div>
  </header>

  <!-- Main hero banner and call-to-action buttons -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="pill-badge" data-i18n="hero_badge">Made for the Durian Tunggal community</span>
        <h1 data-i18n="hero_title">Find Work, Earn More, Anytime in Durian Tunggal</h1>
        <p data-i18n="hero_desc">
          A little time. A new opportunity. Find flexible gigs as a student, or connect
          your local business with dependable campus talent.
        </p>
        <div class="hero-buttons">
          <a href="jobs.php" class="btn btn-primary" data-i18n="hero_cta_find">&rarr; Find Gigs</a>
          <a href="post-job.php" class="btn btn-outline" data-i18n="hero_cta_post">+ Post a Job</a>
        </div>
        <div class="hero-note" data-i18n="hero_note">Local opportunities. Verified people. Real connections.</div>
      </div>

      <div class="hero-visual">
        <div class="hero-visual-header">
          <img src="images/logo.png" alt="PartiGo" style="height: 36px;" />
          <span class="badge-verified" style="margin-bottom: 0;">UTeM Community</span>
        </div>
        <div class="floating-card">
          <strong>Small gigs. Big possibilities.</strong>
          <span>Build experience while you earn around UTeM campus &amp; Durian Tunggal.</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Key platform metrics overview -->
  <section class="stats-strip">
    <div class="container stats-grid">
      <div class="stat-item">
        <div class="stat-number" id="stat-jobs-count">128</div>
        <div class="stat-label">
          <strong>Active Jobs</strong>
          <span>Flexible opportunities nearby</span>
        </div>
      </div>
      <div class="stat-item">
        <div class="stat-number">1,240</div>
        <div class="stat-label">
          <strong>Verified Students</strong>
          <span>A growing campus community</span>
        </div>
      </div>
      <div class="stat-item">
        <div class="stat-number">86</div>
        <div class="stat-label">
          <strong>Local Businesses Served</strong>
          <span>Connected to student talent</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Quick-filter gig category cards -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <div class="section-kicker">FIND YOUR FIT</div>
          <h2>There's a gig for your kind of day.</h2>
          <p>From a quick campus errand to your next weekend role.</p>
        </div>
      </div>

      <div class="category-grid">
        <a href="jobs.php?category=Campus%20Errands" class="category-card">
          <div class="cat-icon">CE</div>
          <h3>Campus Errands</h3>
          <p>Quick tasks between classes</p>
        </a>
        <a href="jobs.php?category=Food%20Delivery" class="category-card">
          <div class="cat-icon">FD</div>
          <h3>Food Delivery</h3>
          <p>Deliver around your campus</p>
        </a>
        <a href="jobs.php?category=F%26B%20Part-Time" class="category-card">
          <div class="cat-icon">FB</div>
          <h3>F&amp;B Part-Time</h3>
          <p>Join the local caf&eacute; scene</p>
        </a>
        <a href="jobs.php?category=Event%20Helper" class="category-card">
          <div class="cat-icon">EH</div>
          <h3>Event Helper</h3>
          <p>Be part of something bigger</p>
        </a>
        <a href="jobs.php?category=Retail%20Assistant" class="category-card">
          <div class="cat-icon">RA</div>
          <h3>Retail Assistant</h3>
          <p>Build real-world experience</p>
        </a>
      </div>
    </div>
  </section>

  <!-- Featured gig listings populated dynamically by app.js -->
  <section class="section" style="padding-top: 0;">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>Good opportunities, right around you.</h2>
          <p>Featured active gigs from your local community.</p>
        </div>
        <a href="jobs.php" class="btn btn-outline">&rarr; Browse all jobs</a>
      </div>

      <div class="jobs-grid" id="featured-jobs-grid"></div>
    </div>
  </section>

  <!-- Three-step onboarding workflow -->
  <section class="section steps-section" id="how-it-works">
    <div class="container">
      <div class="section-header">
        <div>
          <div class="section-kicker">A SIMPLER WAY TO CONNECT</div>
          <h2>Your next opportunity starts here.</h2>
        </div>
      </div>

      <div class="steps-grid">
        <div class="step-card">
          <div class="cat-icon">1</div>
          <h3>Create your profile</h3>
          <p>Tell the community who you are and what you can do.</p>
        </div>
        <div class="step-card">
          <div class="cat-icon">2</div>
          <h3>Find your match</h3>
          <p>Explore nearby gigs that work around your timetable.</p>
        </div>
        <div class="step-card">
          <div class="cat-icon">3</div>
          <h3>Connect &amp; get going</h3>
          <p>Apply, get accepted and agree the details with your employer.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Employer job posting call-to-action banner -->
  <section class="cta-banner">
    <div class="container cta-inner">
      <div>
        <h2>Local business. Local talent. Better together.</h2>
        <p>Need an extra pair of hands? Post a job or a campus micro-task today.</p>
      </div>
      <a href="post-job.php" class="btn btn-primary">&rarr; Post a Job Now</a>
    </div>
  </section>

  <!-- Site-wide footer and navigation links -->
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <strong>PartiGo</strong> &mdash; A community platform for students and local businesses in UTeM, Durian Tunggal.
      </div>
      <div class="footer-links">
        <a href="jobs.php">Find Jobs</a>
        <a href="applications.php">My Applications</a>
        <a href="post-job.php">Post a Task</a>
        <a href="login.php">Log In</a>
      </div>
    </div>
  </footer>

  <!-- Interactive modal for viewing and applying to a job -->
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