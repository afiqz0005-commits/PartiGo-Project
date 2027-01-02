<?php
// Page title and anti-cache headers
$pageTitle = "PartiGo — Register";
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

    <!-- Right registration form panel -->
    <main class="auth-right">
      <div class="auth-box">
        <a href="index.php" class="back-link">&larr; Back to home</a>

        <!-- Login / Register tab switcher -->
        <div class="mode-tabs">
          <a href="login.php" class="mode-tab">Log In</a>
          <a href="register.php" class="mode-tab active">Register</a>
        </div>

        <h2>Your next chapter starts here.</h2>
        <p class="auth-subtitle">Join the community. Find your next opportunity.</p>

        <form id="register-form">
          <!-- Account role selector -->
          <label style="display: block; font-size: 0.82rem; font-weight: 600; margin-bottom: 8px;">I'm joining as a</label>
          <div class="role-selector">
            <label class="role-option">
              <input type="radio" name="role" value="student" checked />
              <span>Student Job Seeker</span>
            </label>
            <label class="role-option">
              <input type="radio" name="role" value="employer" />
              <span>Employer / Business</span>
            </label>
          </div>

          <div class="form-group">
            <label for="reg-name">Full Name / Business Name</label>
            <input type="text" id="reg-name" class="form-control" placeholder="Syamim Raif" required />
          </div>

          <div class="form-group">
            <label for="reg-email">Email</label>
            <input type="email" id="reg-email" class="form-control" placeholder="syamim@student.utem.edu.my" required />
          </div>

          <div class="form-group">
            <label for="reg-password">Password</label>
            <input type="password" id="reg-password" class="form-control" placeholder="Create a password" minlength="8" required />
            <div class="form-hint">At least 8 characters, including a letter and a number.</div>
          </div>

          <div class="form-group">
            <label for="reg-phone">Phone Number</label>
            <input type="tel" id="reg-phone" class="form-control" placeholder="+60 12 345 6789" required />
          </div>

          <p class="form-hint" style="margin-bottom: 14px;">
            By creating an account, you agree to our Terms of Service and Privacy Policy.
          </p>

          <button type="submit" class="btn btn-primary" style="width: 100%; padding: 11px;">&rarr; Create Account</button>
        </form>

        <div class="auth-switch-text">
          Already have an account? <a href="login.php">Log In</a>
        </div>
      </div>
    </main>
  </div>

  <div class="toast" id="toast"></div>
  <script src="js/app.js"></script>
</body>
</html>