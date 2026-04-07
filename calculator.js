const $ = id => document.getElementById(id);

const inputs = ['currentAge','ltcStartAge','ltcEndAge','inflationRate','investmentReturn','currentAnnualCost'];

function fmt(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function fmtExact(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function animateValue(el) {
  el.classList.remove('updated');
  void el.offsetWidth; // reflow
  el.classList.add('updated');
}

function calculate() {
  const currentAge       = parseFloat($('currentAge').value) || 0;
  const ltcStartAge      = parseFloat($('ltcStartAge').value) || 0;
  const ltcEndAge        = parseFloat($('ltcEndAge').value) || 0;
  const inflationRate    = parseFloat($('inflationRate').value) / 100 || 0;
  const investmentReturn = parseFloat($('investmentReturn').value) / 100 || 0;
  const currentCost      = parseFloat($('currentAnnualCost').value) || 0;

  // Auto-calculated intermediates
  const yearsUntilLTC = ltcStartAge - currentAge;
  const yearsOfLTC    = ltcEndAge - ltcStartAge;
  const realReturn    = ((1 + investmentReturn) / (1 + inflationRate)) - 1;

  // Inflation-adjusted annual cost at LTC start
  const inflatedCost = currentCost * Math.pow(1 + inflationRate, yearsUntilLTC);

  // Lump sum needed at LTC starting age (PV of annuity at real return)
  let lumpSumAtStart;
  if (realReturn === 0) {
    lumpSumAtStart = inflatedCost * yearsOfLTC;
  } else {
    lumpSumAtStart = inflatedCost * (1 - Math.pow(1 + realReturn, -yearsOfLTC)) / realReturn;
  }

  // Lump sum needed today (PV of lumpSumAtStart)
  const lumpSumToday = lumpSumAtStart / Math.pow(1 + investmentReturn, yearsUntilLTC);

  // Required annual savings (FV of annuity = lumpSumAtStart)
  let annualSavings;
  if (investmentReturn === 0) {
    annualSavings = lumpSumAtStart / yearsUntilLTC;
  } else {
    annualSavings = lumpSumAtStart * investmentReturn / (Math.pow(1 + investmentReturn, yearsUntilLTC) - 1);
  }

  // Update outputs
  const els = {
    lumpSumAtStart: $('lumpSumAtStart'),
    lumpSumToday:   $('lumpSumToday'),
    annualSavings:  $('annualSavings'),
  };

  els.lumpSumAtStart.textContent = fmt(lumpSumAtStart);
  els.lumpSumToday.textContent   = fmt(lumpSumToday);
  els.annualSavings.textContent  = fmtExact(annualSavings);

  Object.values(els).forEach(animateValue);

  // Assumption chips
  $('chipYears').textContent       = `${yearsUntilLTC} yrs until LTC`;
  $('chipLtcYears').textContent    = `${yearsOfLTC} yrs of care`;
  $('chipRealReturn').textContent  = `${(realReturn * 100).toFixed(2)}% real return`;
  $('chipInflatedCost').textContent = `${fmtExact(inflatedCost)}/yr at LTC start`;

  // Apply prefix padding to dollar input
  $('currentAnnualCost').classList.add('has-prefix');
}

inputs.forEach(id => {
  const el = $(id);
  if (el) el.addEventListener('input', calculate);
});

// Init prefix padding
$('currentAnnualCost').classList.add('has-prefix');

calculate();
