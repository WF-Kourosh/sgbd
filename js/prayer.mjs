// Silvio's answer. There is no server: WhatsApp opens with the message written, and he picks who gets it.

export const prayer = (weekend, template) => template.replace('{weekend}', weekend.full);

// No phone number on purpose: the repository is public, so nobody's contact details belong in it.
export const whatsapp = text => `https://wa.me/?text=${encodeURIComponent(text)}`;
