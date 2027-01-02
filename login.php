<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — Log In";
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
  <!-- Split auth layout -->
  <div class="auth-wrapper">
    <!-- Left branding panel -->
    <aside class="auth-left">
      <div class="auth-left-top">
        <a href="index.php" class="logo">
          <img src="images/logo.png" alt="PartiGo Logo" class="logo-img" />
        </a>
        <button type="button" class="theme-btn" id="theme-toggle">Dark Mode</button>
      </div>

      <div class="auth-hero">
        <h1>Connecting Students &amp; Local Businesses in Durian Tunggal</h1>
        <p>Turn free time into opportunity. Build skills, earn locally, and grow with your community.</p>
        <div class="auth-community">
          <div class="avatar-group">
            <span class="avatar-dot">AH</span>
            <span class="avatar-dot">AZ</span>
            <span class="avatar-dot">NR</span>
          </div>
          <span>1,240 verified students. One community.</span>
        </div>
      </div>

      <div class="auth-left-footer">
        An independent community platform for UTeM, Durian Tunggal. Not an official UTeM service.<br />
        &copy; <?= date("Y") ?> PartiGo
      </div>
    </aside>

    <!-- Right login form panel -->
    <main class="auth-right">
      <div class="auth-box">
        <a href="index.php" class="back-link">&larr; Back to home</a>

        <!-- Login / Register tab switcher -->
        <div class="mode-tabs">
          <a href="login.php" class="mode-tab active">Log In</a>
          <a href="register.php" class="mode-tab">Register</a>
        </div>

        <h2>Welcome back.</h2>
        <p class="auth-subtitle">Log in to discover opportunities and keep things moving.</p>

        <form id="login-form">
          <div class="form-group">
            <label for="login-email">Email</label>
            <input type="email" id="login-email" class="form-control" placeholder="syamim@student.utem.edu.my" required />
          </div>

          <div class="form-group">
            <label for="login-password">Password</label>
            <input type="password" id="login-password" class="form-control" placeholder="Enter your password" required />
          </div>

          <div class="form-row-between">
            <label style="display: flex; align-items: center; gap: 6px; font-weight: normal; cursor: pointer;">
              <input type="checkbox" checked />
              <span>Remember Me</span>
            </label>
            <a href="#" id="forgot-password-link" style="color: var(--primary); text-decoration: none;">Forgot Password?</a>
          </div>

          <button type="submit" class="btn btn-primary" style="width: 100%; padding: 11px;">&rarr; Log In to PartiGo</button>
        </form>

        <div class="auth-switch-text">
          New to PartiGo? <a href="register.php">Create an account</a>
        </div>

        <div class="privacy-box">
          <strong>Your community. Your privacy.</strong><br />
          Only approved employers can see the contact details you share when you apply for a gig.
        </div>
      </div>
    </main>
  </div>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>