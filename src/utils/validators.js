/**
 * Validates an email address (RFC 5322 simplified).
 * @param {string} email
 * @returns {boolean}
 */
export function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

/**
 * Validates a 10-digit mobile number.
 * @param {string} phone
 * @returns {boolean}
 */
export function validatePhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  return /^\d{10}$/.test(phone.trim());
}

/**
 * Validates age is an integer between 18 and 120.
 * @param {number|string} age
 * @returns {boolean}
 */
export function validateAge(age) {
  const n = parseInt(age, 10);
  return !isNaN(n) && Number.isInteger(n) && n >= 18 && n <= 120;
}

/**
 * Validates the full membership registration form.
 * Returns an errors object. Empty means valid.
 * @param {object} data
 * @returns {object} errors keyed by field name
 */
export function validateMemberForm(data) {
  const errors = {};

  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required';
  } else if (data.fullName.trim().length > 100) {
    errors.fullName = 'Full name must be 100 characters or less';
  }

  if (!data.mobileNumber || data.mobileNumber.trim() === '') {
    errors.mobileNumber = 'Mobile number is required';
  } else if (!validatePhone(data.mobileNumber)) {
    errors.mobileNumber = 'Mobile number must be exactly 10 digits';
  }

  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.address || data.address.trim() === '') {
    errors.address = 'Address is required';
  } else if (data.address.trim().length > 255) {
    errors.address = 'Address must be 255 characters or less';
  }

  if (!data.district || data.district.trim() === '') {
    errors.district = 'District is required';
  } else if (data.district.trim().length > 100) {
    errors.district = 'District must be 100 characters or less';
  }

  if (!data.state || data.state.trim() === '') {
    errors.state = 'State is required';
  } else if (data.state.trim().length > 100) {
    errors.state = 'State must be 100 characters or less';
  }

  if (!data.profession || data.profession.trim() === '') {
    errors.profession = 'Profession is required';
  } else if (data.profession.trim().length > 100) {
    errors.profession = 'Profession must be 100 characters or less';
  }

  if (data.age === '' || data.age === null || data.age === undefined) {
    errors.age = 'Age is required';
  } else if (!validateAge(data.age)) {
    errors.age = 'Age must be a whole number between 18 and 120';
  }

  const validGenders = ['Male', 'Female', 'Other'];
  if (!data.gender || data.gender.trim() === '') {
    errors.gender = 'Gender is required';
  } else if (!validGenders.includes(data.gender)) {
    errors.gender = 'Gender must be Male, Female, or Other';
  }

  return errors;
}

/**
 * Validates a contact form submission.
 * @param {object} data
 * @returns {object} errors keyed by field name
 */
export function validateContactForm(data) {
  const errors = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'Name is required';
  } else if (data.name.trim().length > 100) {
    errors.name = 'Name must be 100 characters or less';
  }

  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.subject || data.subject.trim() === '') {
    errors.subject = 'Subject is required';
  } else if (data.subject.trim().length > 200) {
    errors.subject = 'Subject must be 200 characters or less';
  }

  if (!data.message || data.message.trim() === '') {
    errors.message = 'Message is required';
  } else if (data.message.trim().length > 1000) {
    errors.message = 'Message must be 1000 characters or less';
  }

  return errors;
}

/**
 * Searches the predefined Q&A array for a matching answer.
 * Case-insensitive word-split search against each question field.
 * Returns the first match's answer, or the fallback string.
 *
 * @param {string} input - Visitor's question input
 * @param {Array<{question: string, answer: string}>} qaArray
 * @returns {string} answer or fallback message
 */
export function findAnswer(input, qaArray) {
  if (!input || !input.trim() || !Array.isArray(qaArray)) {
    return 'Please contact party support for more details.';
  }

  const words = input
    .toLowerCase()
    .split(/\s+/)
    .filter(w => w.length > 1); // ignore single chars

  if (words.length === 0) {
    return 'Please contact party support for more details.';
  }

  for (const qa of qaArray) {
    const questionLower = qa.question.toLowerCase();
    const matched = words.some(word => questionLower.includes(word));
    if (matched) {
      return qa.answer;
    }
  }

  return 'Please contact party support for more details.';
}
