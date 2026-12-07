(() => {
  const EMAIL = ['haidershafiq03', 'gmail.com'].join('@');
  const BUDGETS = {
    USD: ['$500', 'Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000 or more'],
    GBP: ['£400', 'Under £400', '£400 – £1,200', '£1,200 – £4,000', '£4,000 or more'],
    INR: ['₨50,000', 'Under ₨50,000', '₨50,000 – ₨1.25 lakh', '₨1.25 – ₨4 lakh', '₨4 lakh or more']
  };
  const currencyDefault = (() => {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return /Calcutta|Kolkata/.test(zone) ? 'INR'
        : /^Europe\/(London|Belfast|Guernsey|Jersey|Isle_of_Man)/.test(zone) ? 'GBP' : 'USD';
    } catch (error) {
      return 'USD';
    }
  })();
  const dialog = document.createElement('dialog');
  dialog.className = 'hire-steps';
  dialog.setAttribute('aria-labelledby', 'hireStepsTitle');
  dialog.innerHTML = `
    <div class="hire-steps__panel">
      <button class="hire-steps__close" type="button" aria-label="Close">×</button>
      <div class="hire-steps__form" id="hireStepsForm">
        <header class="hire-steps__heading">
          <p class="hire-steps__eyebrow">Hire me</p>
          <h2 id="hireStepsTitle">Tell me what you need built.</h2>
          <small class="hire-steps__min">Five quick questions. Projects start at <b id="hireStepsMin"></b>.</small>
        </header>
        <form novalidate>
          <div class="hire-steps__progress" aria-hidden="true">
            <span id="hireStepsCount">1 of 5</span>
            <span class="hire-steps__bar"><i id="hireStepsBar"></i></span>
          </div>
          <fieldset data-step="1">
            <legend>What do you need?</legend>
            <label class="hire-steps__option"><input type="radio" name="service" value="Website or web app"><span>Website or web app</span></label>
            <label class="hire-steps__option"><input type="radio" name="service" value="iOS or mobile app"><span>Mobile app</span></label>
            <label class="hire-steps__option"><input type="radio" name="service" value="UI/UX design"><span>UI/UX design for a product</span></label>
            <label class="hire-steps__option"><input type="radio" name="service" value="DevOps &amp; Cloud Engineering"><span>AI Automation &amp; Engineering</span></label>
            <label class="hire-steps__option"><input type="radio" name="service" value="Powerlifting &amp; Coaching"><span>Photography &amp; Videography</span></label>
            <label class="hire-steps__option"><input type="radio" name="service" value="question"><span>I have a question about this website</span></label>
          </fieldset>
          <fieldset data-step="2" hidden>
            <legend>What's your budget for this project?</legend>
            <div class="hire-steps__currency" role="radiogroup" aria-label="Currency">
              <label><input type="radio" name="currency" value="USD"><span>USD $</span></label>
              <label><input type="radio" name="currency" value="GBP"><span>GBP £</span></label>
              <label><input type="radio" name="currency" value="INR"><span>PKR ₨</span></label>
            </div>
            <label class="hire-steps__option"><input type="radio" name="budget" value="under"><span data-budget="0">Under $500</span></label>
            <label class="hire-steps__option"><input type="radio" name="budget" value="1"><span data-budget="1">$500 – $1,500</span></label>
            <label class="hire-steps__option"><input type="radio" name="budget" value="2"><span data-budget="2">$1,500 – $5,000</span></label>
            <label class="hire-steps__option"><input type="radio" name="budget" value="3"><span data-budget="3">$5,000 or more</span></label>
          </fieldset>
          <fieldset data-step="3" hidden>
            <legend>When do you want to start?</legend>
            <label class="hire-steps__option"><input type="radio" name="timeline" value="Within a month"><span>Within a month</span></label>
            <label class="hire-steps__option"><input type="radio" name="timeline" value="In 1 to 3 months"><span>In 1 to 3 months</span></label>
            <label class="hire-steps__option"><input type="radio" name="timeline" value="Flexible"><span>I'm flexible</span></label>
            <label class="hire-steps__option"><input type="radio" name="timeline" value="Just exploring"><span>Just exploring for now</span></label>
          </fieldset>
          <fieldset data-step="4" hidden>
            <legend>Who is this for?</legend>
            <label class="hire-steps__option"><input type="radio" name="client_type" value="Established business"><span>An established business</span></label>
            <label class="hire-steps__option"><input type="radio" name="client_type" value="Startup"><span>A startup</span></label>
            <label class="hire-steps__option"><input type="radio" name="client_type" value="Agency"><span>An agency, for one of its clients</span></label>
            <label class="hire-steps__option"><input type="radio" name="client_type" value="Personal project"><span>A personal project</span></label>
          </fieldset>
          <fieldset data-step="5" hidden>
            <legend>Last step: how do I reach you?</legend>
            <label for="hireName"><span>Name</span><input id="hireName" name="name" type="text" required maxlength="80" placeholder="Your name" autocomplete="name"></label>
            <label for="hireEmail"><span>Work email</span><input id="hireEmail" name="email" type="email" required maxlength="120" placeholder="you@company.com" autocomplete="email"></label>
            <label for="hirePhone"><span>Phone</span><input id="hirePhone" name="phone" type="tel" required maxlength="20" minlength="7" pattern="[\\d\\s\\-\\+\\(\\)]{7,20}" placeholder="+1 555 123 4567" autocomplete="tel" title="Phone number with country code"></label>
            <label for="hireSite"><span>Company or website <em>(optional)</em></span><input id="hireSite" name="website" type="text" maxlength="160" placeholder="northwind.studio" autocomplete="organization"></label>
            <label for="hireProject"><span>About the project</span><textarea id="hireProject" name="project" rows="4" required minlength="40" maxlength="1500" placeholder="What are you building, and what should it achieve? Links help."></textarea></label>
          </fieldset>
          <div class="hire-steps__honeypot" aria-hidden="true">
            <label for="hireCompany">Company <input id="hireCompany" name="company" type="text" tabindex="-1" autocomplete="off"></label>
          </div>
          <p class="hire-steps__error" id="hireStepsError" role="alert"></p>
          <div class="hire-steps__actions">
            <button type="button" class="hire-steps__back" id="hireStepsBack" hidden>Back</button>
            <small>I reply within one business day.</small>
            <button type="submit" class="hire-steps__next" id="hireStepsNext">Next</button>
          </div>
        </form>
      </div>
      <section class="hire-steps__success" id="hireStepsSuccess" role="status" aria-live="polite" hidden>
        <h2 tabindex="-1">Almost there</h2>
        <p>Your email app has opened with your message ready to go. Press send there and I'll reply within one business day.</p>
        <button class="hire-steps__close-action" type="button" data-close>Close</button>
      </section>
      <section class="hire-steps__stop" id="hireStepsStop" role="status" aria-live="polite" hidden>
        <h2 tabindex="-1"></h2>
        <p></p>
        <div class="hire-steps__stop-actions">
          <button type="button" class="hire-steps__back" data-stop-back>Change my answer</button>
          <button type="button" class="hire-steps__close-action" data-close>Close</button>
        </div>
      </section>
    </div>
  `;
  document.body.append(dialog);

  const $ = selector => dialog.querySelector(selector);
  const form = $('form');
  const fields = [...form.querySelectorAll('fieldset')];
  const formView = $('#hireStepsForm');
  const successView = $('#hireStepsSuccess');
  const stopView = $('#hireStepsStop');
  const MIN_FORM_TIME = 3000;
  let step = 1;
  let lastInput = 'mouse';
  let opener = null;
  let startedAt = 0;
  let stopReturnStep = 1;

  function setCurrency(currency) {
    const values = BUDGETS[currency] || BUDGETS.USD;
    form.querySelector(`input[name="currency"][value="${currency}"]`).checked = true;
    form.querySelectorAll('[data-budget]').forEach(label => {
      label.textContent = values[Number(label.dataset.budget) + 1];
    });
    $('#hireStepsMin').textContent = values[0];
  }

  function focusStep() {
    const activeFieldset = fields[step - 1];
    (activeFieldset.querySelector('input:checked') || activeFieldset.querySelector('input'))?.focus({ preventScroll: true });
  }

  function showStep(number, focus) {
    step = number;
    $('#hireStepsError').textContent = '';
    fields.forEach((fieldset, index) => {
      fieldset.hidden = index !== number - 1;
    });
    $('#hireStepsCount').textContent = `${number} of 5`;
    $('#hireStepsBar').style.width = `${number * 20}%`;
    $('#hireStepsBack').hidden = number === 1;
    $('#hireStepsNext').textContent = number === 5 ? 'Write the email' : 'Next';
    if (focus) focusStep();
  }

  function showStop(title, text, returnStep) {
    stopReturnStep = returnStep;
    $('#hireStepsStop h2').textContent = title;
    $('#hireStepsStop p').textContent = text;
    formView.hidden = true;
    stopView.hidden = false;
    $('#hireStepsStop h2').focus();
  }

  function checkStep() {
    const answers = new FormData(form);
    if (step === 1) {
      if (!answers.get('service')) {
        $('#hireStepsError').textContent = 'Pick the option closest to what you need.';
        return false;
      }
      if (answers.get('service') === 'question') {
        showStop('This form is for hiring me',
          'I keep it for paid client projects, so I can’t answer questions about how this site was made or general advice here. Thanks for stopping by, and for the interest in the work.', 1);
        return false;
      }
    }
    if (step === 2) {
      if (!answers.get('budget')) {
        $('#hireStepsError').textContent = 'Choose a budget range.';
        return false;
      }
      if (answers.get('budget') === 'under') {
        showStop('My projects start at ' + BUDGETS[answers.get('currency')][0],
          'That’s the smallest budget I can do good work for. If your budget changes, I’d be glad to hear from you then.', 2);
        return false;
      }
    }
    if (step === 3 && !answers.get('timeline')) {
      $('#hireStepsError').textContent = 'Choose when you’d like to start.';
      return false;
    }
    if (step === 4 && !answers.get('client_type')) {
      $('#hireStepsError').textContent = 'Choose who the project is for.';
      return false;
    }
    if (step === 5) {
      for (const input of fields[4].querySelectorAll('input, textarea')) {
        if (!input.checkValidity()) {
          $('#hireStepsError').textContent = input.id === 'hireProject' ? 'Tell me a little more about the project (at least a sentence or two).'
            : input.id === 'hirePhone' ? 'Add a phone number with its country code.'
              : input.id === 'hireEmail' ? 'Check your email address.' : 'Fill in your name.';
          input.focus();
          return false;
        }
      }
    }
    return true;
  }

  function reset() {
    form.reset();
    $('#hireCompany').value = '';
    setCurrency(currencyDefault);
    showStep(1, false);
    formView.hidden = false;
    successView.hidden = true;
    stopView.hidden = true;
  }

  window.openHireQuestionnaire = () => {
    opener = document.activeElement;
    reset();
    startedAt = performance.now();
    dialog.showModal();
    setTimeout(focusStep, 120);
  };

  dialog.querySelectorAll('[data-close], .hire-steps__close').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    reset();
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
  });

  document.addEventListener('pointerdown', () => { lastInput = 'mouse'; }, true);
  document.addEventListener('keydown', event => {
    if (['Tab', 'Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) lastInput = 'key';
  }, true);

  form.querySelectorAll('input[name="currency"]').forEach(input => {
    input.addEventListener('change', () => setCurrency(input.value));
  });
  form.addEventListener('change', event => {
    if (!['service', 'budget', 'timeline', 'client_type'].includes(event.target.name) || lastInput !== 'mouse') return;
    setTimeout(() => {
      if (checkStep()) showStep(step + 1, true);
    }, 180);
  });
  form.addEventListener('input', () => { $('#hireStepsError').textContent = ''; });
  $('#hireStepsBack').addEventListener('click', () => showStep(Math.max(1, step - 1), true));
  $('[data-stop-back]').addEventListener('click', () => {
    stopView.hidden = true;
    formView.hidden = false;
    showStep(stopReturnStep, true);
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!checkStep()) return;
    if (step < 5) {
      showStep(step + 1, true);
      return;
    }
    if ($('#hireCompany').value.trim()) {
      $('#hireStepsError').textContent = 'We could not verify this request. Please use another contact method.';
      return;
    }
    if (performance.now() - startedAt < MIN_FORM_TIME) {
      $('#hireStepsError').textContent = 'Please take a moment to review your request before submitting.';
      return;
    }

    const value = name => (new FormData(form).get(name) || '').toString().trim();
    const currency = value('currency');
    const tier = Number(value('budget'));
    const budget = BUDGETS[currency][tier + 1];
    const score = (tier >= 2 ? 2 : 1) + (value('client_type') === 'Personal project' ? 0 : 1) + (value('timeline') === 'Just exploring' ? 0 : 1);
    const grade = score >= 4 ? 'A' : score === 3 ? 'B' : 'C';
    const subject = `[${grade}] ${value('service')} · ${budget} · ${value('name')}`;
    const body = `Hi Haider,\n\n${value('project')}\n\nService: ${value('service')}\nBudget: ${budget}\nStart: ${value('timeline')}\nFor: ${value('client_type')}${value('website') ? '\nCompany: ' + value('website') : ''}\n\n— ${value('name')}\n${value('email')}\n${value('phone')}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formView.hidden = true;
    successView.hidden = false;
    successView.querySelector('h2').focus();
  });

  setCurrency(currencyDefault);
  showStep(1, false);
})();
