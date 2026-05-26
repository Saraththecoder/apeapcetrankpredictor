/**
 * AP EAPCET 2026 Rank Predictor Engine
 * Optimized for Performance and accuracy
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements Selection & Caching
  const form = document.getElementById('predictorForm');
  const eapcetInput = document.getElementById('eapcetScore');
  const ipeInput = document.getElementById('ipeMarks');
  const eapcetError = document.getElementById('eapcetError');
  const ipeError = document.getElementById('ipeError');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = submitBtn.querySelector('.btn-text');
  const spinner = submitBtn.querySelector('.spinner');
  
  const resultsSection = document.getElementById('resultsSection');
  const warningBanner = document.getElementById('warningBanner');
  const rankValue = document.getElementById('rankValue');
  const eapcetWeightDisplay = document.getElementById('eapcetWeightDisplay');
  const ipeWeightDisplay = document.getElementById('ipeWeightDisplay');
  const combinedScoreDisplay = document.getElementById('combinedScoreDisplay');

  const themeToggle = document.getElementById('themeToggle');
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');

  // Theme Management Module
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'light');
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      moonIcon.classList.add('hidden');
      sunIcon.classList.remove('hidden');
    }
  };

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      moonIcon.classList.add('hidden');
      sunIcon.classList.remove('hidden');
    }
  });

  initTheme();

  // Mathematical Utilities
  /**
   * Linear Interpolation to calculate exact rank within a bound
   */
  const interpolate = (val, x0, x1, y0, y1) => {
    return Math.round(y0 + ((val - x0) * (y1 - y0)) / (x1 - x0));
  };

  /**
   * Rank Prediction Logic based on Combined Score
   */
  const predictRank = (score) => {
    if (score >= 90) return Math.max(1, interpolate(score, 90, 100, 100, 1));
    if (score >= 80) return interpolate(score, 80, 89.99, 1000, 101);
    if (score >= 70) return interpolate(score, 70, 79.99, 5000, 1001);
    if (score >= 60) return interpolate(score, 60, 69.99, 15000, 5001);
    if (score >= 50) return interpolate(score, 50, 59.99, 50000, 15001);
    if (score >= 40) return interpolate(score, 40, 49.99, 150000, 50001);
    
    // Extrapolation for below 40
    return interpolate(score, 0, 39.99, 300000, 150001);
  };

  // Validation Module
  const validateEapcet = (val) => {
    if (val.trim() === '') return 'Please enter your EAPCET score.';
    const num = parseFloat(val);
    if (isNaN(num)) return 'Must be a valid number.';
    if (num < 0 || num > 160) return 'Score must be between 0 and 160.';
    return null;
  };

  const validateIpe = (val) => {
    if (val.trim() === '') return 'Please enter your IPE marks.';
    const num = parseFloat(val);
    if (isNaN(num) || !Number.isInteger(num)) return 'Must be a valid whole number.';
    if (num < 0 || num > 600) return 'Marks must be between 0 and 600.';
    return null;
  };

  // UI Error Handling
  const showError = (inputEl, errorEl, msg) => {
    inputEl.classList.add('invalid');
    errorEl.textContent = msg;
    errorEl.classList.add('visible');
    inputEl.setAttribute('aria-invalid', 'true');
  };

  const clearError = (inputEl, errorEl) => {
    inputEl.classList.remove('invalid');
    errorEl.classList.remove('visible');
    inputEl.removeAttribute('aria-invalid');
    // Clear text after animation completes
    setTimeout(() => {
      if (!errorEl.classList.contains('visible')) {
        errorEl.textContent = '';
      }
    }, 200);
  };

  // Event Listeners for Live Validation
  eapcetInput.addEventListener('input', (e) => {
    const error = validateEapcet(e.target.value);
    if (error) showError(eapcetInput, eapcetError, error);
    else clearError(eapcetInput, eapcetError);
  });

  ipeInput.addEventListener('input', (e) => {
    const error = validateIpe(e.target.value);
    if (error) showError(ipeInput, ipeError, error);
    else clearError(ipeInput, ipeError);
  });

  // Animation Module
  const animateValue = (obj, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutQuart
      const easeOut = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOut * (end - start) + start);
      
      obj.innerHTML = current.toLocaleString('en-US');
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = end.toLocaleString('en-US');
      }
    };
    window.requestAnimationFrame(step);
  };

  // Main Submission Flow
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const eapcetVal = eapcetInput.value;
    const ipeVal = ipeInput.value;
    
    const errEapcet = validateEapcet(eapcetVal);
    const errIpe = validateIpe(ipeVal);

    if (errEapcet) showError(eapcetInput, eapcetError, errEapcet);
    if (errIpe) showError(ipeInput, ipeError, errIpe);

    // Prevent proceeding if validation fails
    if (errEapcet || errIpe) {
      if (errEapcet) eapcetInput.focus();
      else ipeInput.focus();
      return;
    }

    // Enter Loading State
    submitBtn.disabled = true;
    btnText.classList.add('hidden');
    spinner.classList.remove('hidden');
    
    // Hide previous results to allow re-animation
    resultsSection.classList.add('hidden');
    resultsSection.style.animation = 'none';

    const eapcetNum = parseFloat(eapcetVal);
    const ipeNum = parseInt(ipeVal, 10);

    // Simulate Processing Delay for UX interaction
    setTimeout(() => {
      // Core Weightage Logic (75:25)
      const eapcetWeight = (eapcetNum / 160) * 75;
      const ipeWeight = (ipeNum / 600) * 25;
      const combinedScore = eapcetWeight + ipeWeight;
      
      // Predict Rank based on combined score
      const expectedRank = predictRank(combinedScore);

      // Populate Data
      eapcetWeightDisplay.textContent = eapcetWeight.toFixed(2);
      ipeWeightDisplay.textContent = ipeWeight.toFixed(2);
      combinedScoreDisplay.textContent = combinedScore.toFixed(2);
      
      rankValue.textContent = '0'; // Reset for count-up

      // Threshold Guardrail Check
      if (eapcetNum < 40) {
        warningBanner.classList.remove('hidden');
      } else {
        warningBanner.classList.add('hidden');
      }

      // Exit Loading State
      submitBtn.disabled = false;
      btnText.classList.remove('hidden');
      spinner.classList.add('hidden');

      // Trigger Results Animation
      resultsSection.offsetHeight; // trigger reflow
      resultsSection.style.animation = null;
      resultsSection.classList.remove('hidden');
      
      // Smooth Scroll
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Init Count Up
      animateValue(rankValue, 0, expectedRank, 1500);

    }, 800); // 0.8s simulated delay
  });
});
