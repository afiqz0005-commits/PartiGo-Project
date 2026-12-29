<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — My Applications";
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
        <a href="applications.php" class="active" data-i18n="nav_apps">My Applications</a>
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

  <!-- Page banner -->
  <section class="page-banner">
    <div class="container">
      <div class="page-kicker">APPLICATION TRACKER</div>
      <h1>My Job Applications</h1>
      <p>Track applications, submit job completion photo proof, or review applicants and process Stripe payments.</p>
    </div>
  </section>

  <!-- Main applications and employer working-session area -->
  <main class="container section">
    <div class="section-header">
      <div>
        <h2 id="apps-summary-title">Your Submitted Applications</h2>
        <p>Submit completion photo proof when a gig is done, and check your payment status.</p>
      </div>
      <a href="jobs.php" class="btn btn-primary">+ Browse More Jobs</a>
    </div>

    <!-- Student applications grid -->
    <div class="board-grid" id="applications-grid"></div>

    <!-- Employer section for applicants and active work sessions -->
    <div id="created-jobs-section" style="margin-top: 52px; display: none;">
      <div class="section-header">
        <div>
          <div class="section-kicker">MY POSTED GIGS &amp; TASKS</div>
          <h2 id="created-jobs-title">Applicants on Your Created Jobs</h2>
          <p>Review applicants, inspect completion photos, and pay accepted employees via Stripe.</p>
        </div>
        <a href="post-job.php" class="btn btn-outline">+ Post Another Task</a>
      </div>

      <div id="created-jobs-applicants-wrap"></div>
    </div>
  </main>

  <!-- Worker completion photo proof modal -->
  <div class="modal-backdrop" id="proof-modal">
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="proof-modal-title">
      <div class="modal-header">
        <div>
          <h2 id="proof-modal-title">Submit Job Completion Proof</h2>
          <div class="job-org" id="proof-modal-subtitle">Job Title</div>
        </div>
        <button type="button" class="modal-close" id="proof-modal-close" aria-label="Close modal">&times;</button>
      </div>

      <form id="proof-submit-form">
        <div class="form-group">
          <label for="proof-photo-input">Take Photo or Choose Image Proof (Required)</label>
          <input type="file" id="proof-photo-input" class="form-control" accept="image/*" capture="environment" required />
          <div class="form-hint">On mobile, this opens your camera directly or lets you pick a photo from gallery.</div>
        </div>

        <div id="proof-preview-wrap" class="proof-preview-box" style="display: none;">
          <img id="proof-preview-img" src="" alt="Completion proof preview" />
        </div>

        <div class="form-group">
          <label for="proof-note-input">Completion Notes (Optional)</label>
          <textarea id="proof-note-input" class="form-control" rows="2" placeholder="e.g., Delivered 6 orders to Satria block lobby and confirmed with customer."></textarea>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" id="proof-modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">Mark Job Completed</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Employer Stripe payout simulation modal -->
  <div class="modal-backdrop" id="stripe-pay-modal">
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="stripe-modal-title">
      <div class="modal-header">
        <div>
          <h2 id="stripe-modal-title">Stripe Payout to Employee</h2>
          <div class="job-org" id="stripe-modal-subtitle">Employee &amp; Job Info</div>
        </div>
        <button type="button" class="modal-close" id="stripe-modal-close" aria-label="Close modal">&times;</button>
      </div>

      <form id="stripe-pay-form">
        <div class="stripe-summary-box">
          <div><span>Employee:</span> <strong id="stripe-emp-name">-</strong></div>
          <div><span>Gig:</span> <strong id="stripe-job-title">-</strong></div>
          <div><span>Completion Status:</span> <strong id="stripe-work-status">-</strong></div>
          <div><span>Pay Rate Reference:</span> <strong id="stripe-rate-ref">-</strong></div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label for="stripe-amount-input">Payout Amount (RM)</label>
            <input type="number" id="stripe-amount-input" class="form-control" min="1" step="0.01" required />
          </div>

          <div class="form-group">
            <label for="stripe-publishable-key">Stripe Publishable Key (Optional Test)</label>
            <input type="text" id="stripe-publishable-key" class="form-control" placeholder="pk_test_... (optional)" />
          </div>
        </div>

        <div class="form-group">
          <label for="stripe-card-last4">Card / Payout Reference (Test / Demo)</label>
          <input type="text" id="stripe-card-last4" class="form-control" value="4242" maxlength="4" placeholder="Last 4 digits e.g. 4242" required />
          <div class="form-hint">Uses Stripe test checkout simulation locally (or opens Stripe Checkout URL if configured in app.js).</div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" id="stripe-modal-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary" id="stripe-confirm-btn">Pay with Stripe</button>
        </div>
      </form>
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
        <a href="post-job.php">Post a Task</a>
      </div>
    </div>
  </footer>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>

<!-- testing a  comment  -->