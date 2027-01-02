(() => {
  const form = document.getElementById('request-form');
  const status = document.getElementById('form-status');
  const submit = document.getElementById('form-submit');
  const confirmation = document.getElementById('form-confirmation');
  if (!form || !status || !submit || !confirmation) return;

  const requiredControls = [...form.querySelectorAll('[required]')];
  const setStatus = (message, type = 'error') => {
    status.textContent = message;
    status.className = 'form-status ' + (type === 'success' ? 'is-success' : 'is-error');
  };
  const clearStatus = () => {
    status.textContent = '';
    status.className = 'form-status';
  };
  const validateControl = control => {
    const valid = control.checkValidity();
    control.setAttribute('aria-invalid', valid ? 'false' : 'true');
    return valid;
  };

  requiredControls.forEach(control => {
    control.addEventListener('input', () => {
      validateControl(control);
      if (requiredControls.every(item => item.checkValidity())) clearStatus();
    });
    control.addEventListener('change', () => {
      validateControl(control);
      if (requiredControls.every(item => item.checkValidity())) clearStatus();
    });
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    clearStatus();

    const invalidControls = requiredControls.filter(control => !validateControl(control));
    if (invalidControls.length) {
      setStatus('Please complete the required setup details so we can map the right call flow for ABC Plumbing.');
      invalidControls[0].focus();
      return;
    }

    const data = new FormData(form);
    // Silently drop bot submissions. Never show a false success state.
    if (String(data.get('botcheck') || '').trim()) return;

    const config = window.APPSIAN_LANDING_CONFIG || {};
    const accessKey = String(config.formAccessKey || '').trim();
    if (!accessKey) {
      setStatus('This setup form is not connected to its submission service yet. Your details have not been sent. Please contact Appsian AI directly.');
      return;
    }

    data.delete('botcheck');
    data.append('access_key', accessKey);
    data.append('from_name', 'Appsian AI · ABC Plumbing Backup AI Receptionist Setup');
    data.append('replyto', String(data.get('email') || ''));

    submit.disabled = true;
    submit.querySelector('span').textContent = 'SENDING...';
    submit.setAttribute('aria-busy', 'true');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The request could not be submitted.');
      }

      form.hidden = true;
      document.querySelector('.access-card-top').hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
    } catch (error) {
      setStatus('We could not send your setup details just now. They have not been confirmed as sent. Please try again.');
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = 'SEND MY SETUP DETAILS';
      submit.removeAttribute('aria-busy');
    }
  });
})();