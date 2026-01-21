document.addEventListener('DOMContentLoaded', function() {

  // Buttons
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);

  // Submit form handler
  const form = document.querySelector('#compose-form');
  form.addEventListener('submit', function(event) {
    event.preventDefault();  // stop full page reload

    // Send mail through fetch
    fetch('/emails', {
      method: 'POST',
      body: JSON.stringify({
        recipients: document.querySelector('#compose-recipients').value,
        subject: document.querySelector('#compose-subject').value,
        body: document.querySelector('#compose-body').value
      })
    })
    .then(response => response.json())
    .then(result => {
      console.log(result);
      if (result.error) {
        alert(result.error);
        return;
      }
      // ✅ Success: Go to Sent mailbox
      load_mailbox('sent');
    })
    .catch(error => console.error('Error:', error));
  });

  // Default view
  load_mailbox('inbox');
});


// Compose
function compose_email() {
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';

  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';
}


// Load mailbox
function load_mailbox(mailbox) {

  // Show the mailbox and hide other views
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';

  // Clear out the emails view and show the mailbox name
  const view = document.querySelector('#emails-view');
  view.innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

  // Fetch emails for that mailbox
  fetch(`/emails/${mailbox}`)
  .then(response => response.json())
  .then(emails => {
    console.log(emails);

    // If mailbox is empty
    if (emails.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No emails found.';
      view.appendChild(empty);
      return;
    }

    // Create a div for each email
    emails.forEach(email => {
      const element = document.createElement('div');
      element.className = 'email-item';
      element.style.border = '1px solid lightgray';
      element.style.padding = '10px';
      element.style.margin = '5px';
      element.style.cursor = 'pointer';
      element.style.borderRadius = '5px';
      element.style.backgroundColor = email.read ? '#dcdcdc' : 'white';

      // Show sender, subject, timestamp
      element.innerHTML = `
        <strong>${email.sender}</strong> &nbsp;
        ${email.subject}
        <span style="float:right; color:gray;">${email.timestamp}</span>
      `;

      // Add click event (will open the email later)
      element.addEventListener('click', () => view_email(email.id));

      view.appendChild(element);
    });
  });
}

function view_email(email_id) {

  // Hide mailbox and compose views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'none';

  // Show or create email-view container
  let emailView = document.querySelector('#email-view');
  if (!emailView) {
    emailView = document.createElement('div');
    emailView.id = 'email-view';
    document.querySelector('body').appendChild(emailView);
  }
  emailView.style.display = 'block';
  emailView.innerHTML = ''; // clear previous content

  // Fetch the email data
  fetch(`/emails/${email_id}`)
  .then(response => response.json())
  .then(email => {

    // Mark email as read
    if (!email.read) {
      fetch(`/emails/${email_id}`, {
        method: 'PUT',
        body: JSON.stringify({ read: true })
      });
    }

    // Create email content
    const container = document.createElement('div');
    container.innerHTML = `
      <p><strong>From:</strong> ${email.sender}</p>
      <p><strong>To:</strong> ${email.recipients.join(', ')}</p>
      <p><strong>Subject:</strong> ${email.subject}</p>
      <p><strong>Timestamp:</strong> ${email.timestamp}</p>
      <hr>
      <p>${email.body.replace(/\n/g, '<br>')}</p>
    `;

    emailView.appendChild(container);

    // ✅ Archive / Unarchive button (only for Inbox or Archive)
    if (email.sender !== document.querySelector('h2').textContent) { // not sent
      const archiveBtn = document.createElement('button');
      archiveBtn.className = 'btn btn-sm btn-outline-primary';
      archiveBtn.textContent = email.archived ? 'Unarchive' : 'Archive';

      archiveBtn.addEventListener('click', () => {
        fetch(`/emails/${email_id}`, {
          method: 'PUT',
          body: JSON.stringify({ archived: !email.archived })
        })
        .then(() => load_mailbox('inbox')); // after archive/unarchive, reload Inbox
      });

      emailView.appendChild(archiveBtn);
    

    // ✅ Reply button (for all emails)
const replyBtn = document.createElement('button');
replyBtn.className = 'btn btn-sm btn-outline-primary';
replyBtn.textContent = 'Reply';

replyBtn.addEventListener('click', () => {
    // Show compose view
    document.querySelector('#emails-view').style.display = 'none';
    document.querySelector('#email-view').style.display = 'none';
    document.querySelector('#compose-view').style.display = 'block';

    // Prefill the compose form
    document.querySelector('#compose-recipients').value = email.sender;

    // Handle subject: avoid multiple "Re: "
    let subject = email.subject;
    if (!subject.startsWith('Re:')) {
        subject = 'Re: ' + subject;
    }
    document.querySelector('#compose-subject').value = subject;

    // Prefill the body with original message
    document.querySelector('#compose-body').value = `\n\nOn ${email.timestamp}, ${email.sender} wrote:\n${email.body}`;
});

// Append reply button
emailView.appendChild(replyBtn);
    }
  })
  .catch(error => console.error('Error loading email:', error));
}


