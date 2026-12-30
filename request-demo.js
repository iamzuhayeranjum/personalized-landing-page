(() => {
  const form = document.getElementById('request-form');
  const status = document.getElementById('form-status');
  const submit = document.getElementById('form-submit');
  if (!form || !status || !submit) return;

  const setStatus = (message, type) => {
    status.textContent = message;
    status.className = 'form-status ' + (type === 'success' ? 'is-success' : 'is-error');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    if (String(data.get('botcheck') || '').trim()) {
      form.reset();
      setStatus('Thanks. Your enquiry has been received.', 'success');
      return;
    }

    const config = window.APPSIAN_LANDING_CONFIG || {};
    const accessKey = String(config.formAccessKey || '').trim();
    if (!accessKey) {
      setStatus('The form is ready, but its submission service has not been connected yet. Please contact Appsian AI through the main website while this is being configured.', 'error');
      return;
    }

    data.delete('botcheck');
    data.delete('privacy_consent');
    data.append('access_key', accessKey);
    data.append('from_name', 'Appsian AI Website');
    data.append('replyto', String(data.get('email') || ''));

    submit.disabled = true;
    submit.querySelector('span').textContent = 'Sending...';
    status.className = 'form-status';
    status.textContent = '';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The form could not be submitted.');
      }
      form.reset();
      setStatus('Thanks. Your enquiry has been sent to Appsian AI. We will review the details and get back to you.', 'success');
    } catch (error) {
      setStatus('We could not send your enquiry just now. Please try again, or contact Appsian AI through the main website.', 'error');
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = 'Submit Enquiry';
    }
  });
})();